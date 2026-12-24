var CSB_META = "CSB_META_V5:";
var CSB_PREFIX = "[CSB] ";
var CSB_VERSION = "0.22.0";
var CSB_FONT_LIGHT = "GoogleSansFlex-Light";
var CSB_FONT_REGULAR = "GoogleSansFlex-Regular";
var CSB_FONT_MEDIUM = "GoogleSansFlex-Medium";

function CSB_requiredFontStatus() {
    var required = [CSB_FONT_LIGHT, CSB_FONT_REGULAR, CSB_FONT_MEDIUM];
    var found = {};
    var all = app.fonts && app.fonts.allFonts ? app.fonts.allFonts : [];
    var missing = [];
    var i, j, ps;
    for (i = 0; i < all.length; i++) {
        for (j = 0; j < all[i].length; j++) {
            ps = String(all[i][j].postScriptName || "");
            if (ps) found[ps] = true;
        }
    }
    for (i = 0; i < required.length; i++) if (!found[required[i]]) missing.push(required[i]);
    return { installed:missing.length === 0, missing:missing };
}
var CSB_REQUIRED_FONTS_OK = false;
function CSB_assertRequiredFonts() {
    if (CSB_REQUIRED_FONTS_OK) return { installed:true, missing:[] };
    var status = CSB_requiredFontStatus();
    if (!status.installed) throw new Error("Google Sans Flex is required. Install Light, Regular and Medium, restart After Effects, then try again. Missing: " + status.missing.join(", "));
    CSB_REQUIRED_FONTS_OK = true;
    return status;
}
function CSB_getRequiredFontStatus() {
    try { return CSB_ok(CSB_requiredFontStatus()); }
    catch (err) { return CSB_error(err.message || err); }
}

function CSB_ok(data) {
    data = data || {};
    data.ok = true;
    return JSON.stringify(data);
}
function CSB_error(err) { return JSON.stringify({ ok:false, error:String(err) }); }
function CSB_parse(value) { return JSON.parse(value); }
function CSB_decodePayload(value) { return decodeURIComponent(String(value)); }
function CSB_quoteFont(doc) { return CSB_FONT_LIGHT; }
function CSB_symbolFont(doc) { return doc.symbolFont || CSB_FONT_LIGHT; }

function CSB_findLayer(comp, name) {
    var i;
    for (i = 1; i <= comp.numLayers; i++) {
        if (String(comp.layer(i).name) === name) return comp.layer(i);
    }
    return null;
}

function CSB_setCharacterFallbacks(source, quoteFont, symbolFont) {
    try {
        var td = source.value;
        var text = td.text || "";
        var i;
        var ch;
        for (i = 0; i < text.length; i++) {
            ch = text.charAt(i);
            if ("“”‘’".indexOf(ch) >= 0 && quoteFont) {
                try { td.characterRange(i, i + 1).font = quoteFont; } catch (ignoreQuote) {}
            }
            if ("©®™".indexOf(ch) >= 0 && symbolFont) {
                try { td.characterRange(i, i + 1).font = symbolFont; } catch (ignoreSymbol) {}
            }
        }
        source.setValue(td);
    } catch (ignoreRanges) {}
}

function CSB_fontForWeight(weight) {
    if (weight === "medium") return CSB_FONT_MEDIUM;
    if (weight === "regular") return CSB_FONT_REGULAR;
    return CSB_FONT_LIGHT;
}
function CSB_makeTextLayer(comp, name, text, font, size, leading, quoteFont, symbolFont, gapAfter, weight) {
    var layer = comp.layers.addText("");
    layer.name = CSB_PREFIX + name;
    var source = layer.property("Source Text");
    var td = source.value;
    td.text = String(text || "");
    td.font = CSB_fontForWeight(weight);
    td.fontSize = size;
    try { td.fauxBold = false; } catch (ignoreBold) {}
    try { td.tracking = 20; } catch (ignoreTracking) {}
    td.autoLeading = false;
    td.leading = leading;
    td.justification = ParagraphJustification.CENTER_JUSTIFY;
    td.applyFill = true;
    td.fillColor = [0.94, 0.94, 0.94];
    td.applyStroke = false;
    source.setValue(td);
    CSB_setCharacterFallbacks(source, quoteFont, symbolFont);

    var rect = layer.sourceRectAtTime(0, false);
    layer.property("Anchor Point").setValue([
        rect.left + rect.width / 2,
        rect.top + rect.height / 2
    ]);
    return { layer:layer, width:rect.width, height:rect.height, gapAfter:gapAfter };
}

function CSB_audioLink(url) { return url ? " (" + url + ")" : ""; }
function CSB_wrapCreditLine(value, maxChars) {
    var text = String(value || "");
    var result = [];
    var remaining = text;
    var cut;
    var soft;
    while (remaining.length > maxChars) {
        cut = maxChars;
        soft = remaining.lastIndexOf(" ", maxChars);
        if (soft < Math.floor(maxChars * 0.58)) {
            soft = Math.max(remaining.lastIndexOf("/", maxChars), remaining.lastIndexOf("?", maxChars), remaining.lastIndexOf("&", maxChars));
        }
        if (soft >= Math.floor(maxChars * 0.42)) cut = soft + 1;
        result.push(remaining.substring(0, cut).replace(/^\s+|\s+$/g, ""));
        remaining = remaining.substring(cut).replace(/^\s+/, "");
    }
    if (remaining) result.push(remaining);
    return result.join("\r");
}
function CSB_audioText(fields, maxChars) {
    var usage = fields.usage || (fields.extracted ? "extracted" : "original");
    var asset = "";
    var attribution = "";
    var rights = "";
    var parts = [];
    if (fields.title) asset = (usage === "extracted" ? "Extracted from " : "") + "“" + fields.title + "”" + CSB_audioLink(fields.titleLink);
    if (fields.creator) attribution = fields.creator;
    if (fields.source) attribution += (attribution ? " via " : "") + fields.source;
    if (attribution && fields.creatorLink) attribution += CSB_audioLink(fields.creatorLink);
    if (fields.license) rights = (String(fields.license).toLowerCase().indexOf("pixabay") >= 0 ? "Free for use under " : "Licensed under ") + fields.license + CSB_audioLink(fields.licenseLink);
    if (asset) parts.push(CSB_wrapCreditLine(asset, maxChars));
    if (attribution) parts.push(CSB_wrapCreditLine(attribution, maxChars));
    if (rights) parts.push(CSB_wrapCreditLine(rights, maxChars));
    if (fields.modifications) parts.push(CSB_wrapCreditLine("Modifications: " + fields.modifications, maxChars));
    return parts.join("\r");
}

function CSB_writtenText(fields, maxChars) { var f=fields||{},fmt=f.format||"authorSource",parts=[],line="",line2=""; if(fmt==="published"){ line="Adapted from "+(f.textSource||"")+(f.rightsHolder?" © "+f.rightsHolder:""); line2=[f.publisher||"",f.year||""].join(f.publisher&&f.year?", ":""); } else if(fmt==="licensed"){ line=(f.textSource?"“"+f.textSource+"”":"")+(f.textSourceUrl?" ("+f.textSourceUrl+")":""); line2=f.license?"Licensed under "+f.license+(f.licenseUrl?" ("+f.licenseUrl+")":""):""; } else { line=(f.textSource||"")+(f.textSourceUrl?" ("+f.textSourceUrl+")":""); line2=(f.author||"")+(f.authorUrl?" ("+f.authorUrl+")":""); } if(line)parts.push(CSB_wrapCreditLine(line,maxChars)); if(line2)parts.push(CSB_wrapCreditLine(line2,maxChars)); return parts.join("\r"); }
function CSB_videoText(fields, maxChars) { var f=fields||{},parts=[],asset=(f.usage==="adapted"?"Adapted from ":"")+(f.title?"“"+f.title+"”":"")+(f.titleLink?" ("+f.titleLink+")":""),attrib=""; if(f.creator)attrib=f.creator; if(f.source)attrib+=(attrib?" via ":"")+f.source; if(attrib&&f.creatorLink)attrib+=" ("+f.creatorLink+")"; if(asset)parts.push(CSB_wrapCreditLine(asset,maxChars)); if(attrib)parts.push(CSB_wrapCreditLine(attrib,maxChars)); if(f.license)parts.push(CSB_wrapCreditLine("Licensed under "+f.license+(f.licenseLink?" ("+f.licenseLink+")":""),maxChars)); if(f.modifications)parts.push(CSB_wrapCreditLine("Modifications: "+f.modifications,maxChars)); return parts.join("\r"); }
function CSB_imageText(fields, maxChars) { var f=fields||{},line=(f.description||"")+(f.rightsHolder?" © "+f.rightsHolder:""); return line?CSB_wrapCreditLine(line,maxChars):""; }

function CSB_detachCustomChildren(comp, controller) {
    var i;
    var layer;
    if (!controller) return;
    for (i = 1; i <= comp.numLayers; i++) {
        layer = comp.layer(i);
        if (String(layer.name).indexOf(CSB_PREFIX) !== 0 && layer.parent === controller) layer.parent = null;
    }
}

function CSB_removeManagedText(comp) {
    var i;
    var layer;
    for (i = comp.numLayers; i >= 1; i--) {
        layer = comp.layer(i);
        if (String(layer.name).indexOf(CSB_PREFIX) === 0 && String(layer.name) !== CSB_PREFIX + "Controller" && String(layer.name) !== CSB_PREFIX + "Background") {
            try { layer.parent = null; } catch (ignoreParent) {}
            layer.remove();
        }
    }
}

function CSB_preparePersistentLayers(comp) {
    var controller = CSB_findLayer(comp, CSB_PREFIX + "Controller");
    var background = CSB_findLayer(comp, CSB_PREFIX + "Background");
    if (!controller) {
        controller = comp.layers.addNull();
        controller.name = CSB_PREFIX + "Controller";
    }
    controller.guideLayer = true;
    controller.moveToBeginning();

    if (!background) {
        background = comp.layers.addSolid([0,0,0], CSB_PREFIX + "Background", comp.width, comp.height, 1, comp.duration);
    }
    background.name = CSB_PREFIX + "Background";
    background.moveToEnd();
    background.property("Anchor Point").setValue([background.width / 2, background.height / 2]);
    background.property("Position").setValue([comp.width / 2, comp.height / 2]);
    background.property("Scale").setValue([
        Math.max(100, comp.width / background.width * 100),
        Math.max(100, comp.height / background.height * 100)
    ]);
    background.inPoint = 0;
    return { controller:controller, background:background };
}

function CSB_render(comp, doc, preserveScroll) {
    var build = doc.build || {};
    var scale = comp.height / 1080;
    var margin = Math.round(comp.height * 0.08);
    var sizeCopyright = Math.round(32 * scale);
    var sizeHeader = Math.round(48 * scale);
    var sizeSubheader = Math.round(32 * scale);
    var sizeBody = Math.round(26 * scale);
    var sizeCredit = Math.round(26 * scale);
    var gapMedium = Math.round(34 * scale);
    var gapLarge = Math.round(52 * scale);
    var primaryFont = CSB_FONT_LIGHT;
    var quoteFont = CSB_quoteFont(doc);
    var symbolFont = CSB_symbolFont(doc);
    var persistent = CSB_preparePersistentLayers(comp);
    var controller = persistent.controller;
    var preservedControllerKeys = !!preserveScroll && controller.property("Position").numKeys > 0;
    var background = persistent.background;
    var records = [];
    var maxWidth = 0;
    var totalHeight = 0;
    var i;
    var block;
    var text;
    var record;

    CSB_detachCustomChildren(comp, controller);
    CSB_removeManagedText(comp);

    var itemIndex;
    var item;
    function addTextRecord(kind, id, value, formatting) {
        var weight = formatting && formatting.weight ? formatting.weight : (formatting && formatting.bold === true ? "regular" : "light");
        if (!value) return;
        if (kind === "copyright") record = CSB_makeTextLayer(comp, "Copyright " + id, value, primaryFont, sizeCopyright, Math.round(sizeCopyright * 1.2), quoteFont, symbolFont, gapLarge, weight);
        else if (kind === "header") record = CSB_makeTextLayer(comp, "Header " + id, value, primaryFont, sizeHeader, Math.round(sizeHeader * 1.2), quoteFont, symbolFont, gapMedium, weight);
        else if (kind === "subheader") record = CSB_makeTextLayer(comp, "Subheader " + id, value, primaryFont, sizeSubheader, Math.round(sizeSubheader * 1.2), quoteFont, symbolFont, gapMedium, weight);
        else record = CSB_makeTextLayer(comp, "Body " + id, value, primaryFont, sizeBody, Math.round(sizeBody * 1.2), quoteFont, symbolFont, gapMedium, weight);
        records.push(record);
        if (record.width > maxWidth) maxWidth = record.width;
    }

    for (i = 0; i < doc.blocks.length; i++) {
        block = doc.blocks[i];
        if (!block.visible) continue;
        if (block.type === "textGroup") {
            for (itemIndex = 0; itemIndex < (block.items || []).length; itemIndex++) {
                item = block.items[itemIndex];
                if (!item.visible) continue;
                addTextRecord(item.subtype || "body", item.id, String(item.text || ""), item.formatting || { weight:(item.subtype === "header" || item.subtype === "subheader") ? "regular" : "light" });
            }
        } else if (block.type === "audio") {
            text = CSB_audioText(block.fields || {}, Math.max(28, Math.floor((comp.width - margin * 2) / (sizeCredit * 0.66))));
            if (!text) continue;
            record = CSB_makeTextLayer(comp, "Credit " + block.id, text, primaryFont, sizeCredit, Math.round(sizeCredit * 1.24), quoteFont, symbolFont, gapMedium, "light");
            records.push(record);
            if (record.width > maxWidth) maxWidth = record.width;
        } else if (block.type === "image") {
            text = CSB_imageText(block.fields || {}, Math.max(28, Math.floor((comp.width - margin * 2) / (sizeCredit * 0.66))));
            if (!text) continue;
            record = CSB_makeTextLayer(comp, "Image Credit " + block.id, text, primaryFont, sizeCredit, Math.round(sizeCredit * 1.24), quoteFont, symbolFont, gapMedium, "light");
            records.push(record);
            if (record.width > maxWidth) maxWidth = record.width;
        } else if (block.type === "video") {
            text = CSB_videoText(block.fields || {}, Math.max(28, Math.floor((comp.width - margin * 2) / (sizeCredit * 0.66))));
            if (!text) continue;
            record = CSB_makeTextLayer(comp, "Video Credit " + block.id, text, primaryFont, sizeCredit, Math.round(sizeCredit * 1.24), quoteFont, symbolFont, gapMedium, "light");
            records.push(record);
            if (record.width > maxWidth) maxWidth = record.width;
        } else if (block.type === "written") {
            text = CSB_writtenText(block.fields || {}, Math.max(28, Math.floor((comp.width - margin * 2) / (sizeCredit * 0.66))));
            if (!text) continue;
            record = CSB_makeTextLayer(comp, "Written Work Credit " + block.id, text, primaryFont, sizeCredit, Math.round(sizeCredit * 1.24), quoteFont, symbolFont, gapMedium, "light");
            records.push(record);
            if (record.width > maxWidth) maxWidth = record.width;
        }
    }

    for (i = 0; i < records.length; i++) {
        totalHeight += records[i].height;
        if (i < records.length - 1) totalHeight += records[i].gapAfter;
    }

    var cursor = 0;
    for (i = 0; i < records.length; i++) {
        cursor += records[i].height / 2;
        records[i].layer.parent = controller;
        records[i].layer.property("Position").setValue([0, cursor]);
        cursor += records[i].height / 2 + records[i].gapAfter;
    }

    var staticMargin = Math.round(comp.height * 0.05);
    var staticMaxHeight = comp.height - staticMargin * 2;
    var firstBlockCenterY = comp.height * 0.30;
    var normalStartY = firstBlockCenterY - (records.length ? records[0].height / 2 : 0);
    var normalBottomY = normalStartY + totalHeight;
    var scroll = build.mode === "Scroll" || (build.mode === "Auto" && normalBottomY > comp.height - margin);
    // Static credits are always vertically centred within the composition frame
    // (up to the 5% padded max), so short and long static lists both sit balanced.
    // Auto still scrolls only when the 30% layout would overflow the bottom.
    var staticStartY = Math.round((comp.height - totalHeight) / 2);
    var controllerPosition = controller.property("Position");
    controller.property("Anchor Point").setValue([0, 0]);

    if (preservedControllerKeys) {
        // Artist-authored Position animation is owned by the artist on Update.
        // Do not alter expression, keys, values, interpolation, easing, or tangents.
    } else {
        controllerPosition.expression = "";
        while (controllerPosition.numKeys > 0) controllerPosition.removeKey(1);
        if (scroll) {
                comp.duration = build.duration || 5;
                // Scrolling credits begin near the top (top of the first block at 15% of composition height)
                // instead of inheriting the static layout's 30% first-block centre, so the opening lines sit
                // like a title card before the roll starts. End position and duration are unchanged.
                var startY = Math.round(comp.height * 0.15);
                var exitMargin = Math.round(comp.height * 0.06);
                var endY = -totalHeight - exitMargin;
                controllerPosition.setValueAtTime(0, [comp.width / 2, startY]);
                controllerPosition.setValueAtTime(comp.duration, [comp.width / 2, endY]);
            } else {
                comp.duration = 7;
                controllerPosition.setValue([comp.width / 2, staticStartY]);
            }
        
            background.outPoint = comp.duration;
            controller.outPoint = comp.duration;
            for (i = 0; i < records.length; i++) records[i].layer.outPoint = comp.duration;
            controller.moveToBeginning();
            background.moveToEnd();
        
            if (maxWidth > comp.width - margin * 2) throw new Error("Credit line too wide for this format.");
            if (!scroll && totalHeight > staticMaxHeight) throw new Error("Credits too tall for Static. Try Auto or Scroll.");
        
            
    }
    // Layer-order invariants are independent of scroll animation ownership.
    controller.moveToBeginning();
    background.moveToEnd();
    comp.comment = CSB_META + JSON.stringify(doc);
    return comp;
}

function CSB_findCompById(id) {
    var numericId = Number(id);
    var i;
    var item;
    if (!numericId) return null;
    for (i = 1; i <= app.project.numItems; i++) {
        item = app.project.item(i);
        if (item && item.id === numericId && item instanceof CompItem) return item;
    }
    return null;
}

function CSB_selectProjectComp(comp) {
    // Clear only items that are already selected. Assigning selected=false to every project item (including folders)
    // makes After Effects expand each folder in the Project panel and scroll the panel to the bottom.
    var selected = app.project.selection || [];
    var i, item;
    for (i = 0; i < selected.length; i++) {
        item = selected[i];
        if (item && item !== comp) { try { item.selected = false; } catch (ignoreSelection) {} }
    }
    try { comp.selected = true; } catch (ignoreSelect) {}
}

function CSB_getManagedState(id) {
    try {
        var comp = CSB_findCompById(id);
        if (!comp) return CSB_ok({ exists:false, managed:false, id:Number(id) || null });
        var isManaged = String(comp.comment || "").indexOf(CSB_META) === 0;
        return CSB_ok({ exists:true, managed:isManaged, id:comp.id, name:comp.name });
    } catch (err) { return CSB_error(err.message || err); }
}

function CSB_findOrCreateCreditsFolder() {
    // Reuse an existing folder named Credits anywhere in the project (e.g. 01 Comps > Credits, case-insensitive);
    // only when none exists create Credits at the project root.
    var i, item;
    for (i = 1; i <= app.project.numItems; i++) {
        item = app.project.item(i);
        if (item && item instanceof FolderItem && String(item.name || "").replace(/^\s+|\s+$/g, "").toLowerCase() === "credits") return item;
    }
    return app.project.items.addFolder("Credits");
}

function CSB_build(encodedJson) {
    var comp = null;
    app.beginUndoGroup("Build Credits");
    try {
        var doc = CSB_parse(CSB_decodePayload(encodedJson));
        CSB_assertRequiredFonts();
        var build = doc.build || {};
        comp = app.project.items.addComp(build.name || "Credits_01", build.width || 1920, build.height || 1080, 1, 7, build.fps || 25);
        CSB_render(comp, doc);
        try { comp.parentFolder = CSB_findOrCreateCreditsFolder(); } catch (ignoreFolder) {}
        comp.openInViewer();
        return CSB_ok({ name:comp.name, id:comp.id, version:CSB_VERSION });
    } catch (err) {
        if (comp) { try { comp.remove(); } catch (ignoreRemove) {} }
        return CSB_error(err.message || err);
    } finally { app.endUndoGroup(); }
}

function CSB_update(encodedJson, managedCompId) {
    var comp = CSB_findCompById(managedCompId);
    if (!comp && app.project.activeItem && app.project.activeItem instanceof CompItem) comp = app.project.activeItem;
    if (!(comp && comp instanceof CompItem && String(comp.comment).indexOf(CSB_META) === 0)) return CSB_error("The managed Credit Screen Builder composition no longer exists. Build the credits again.");
    app.beginUndoGroup("Update Credits");
    try {
        var doc = CSB_parse(CSB_decodePayload(encodedJson));
        CSB_assertRequiredFonts();
        var build = doc.build || {};
        comp.width = build.width || comp.width;
        comp.height = build.height || comp.height;
        comp.frameRate = build.fps || comp.frameRate;
        comp.name = build.name || comp.name;
        var preserveScroll = false;
        try {
            var previousDoc = CSB_parse(String(comp.comment).substring(CSB_META.length));
            var previousBuild = previousDoc.build || {};
            // A format change moves the coordinate system and text scale, so preserveScroll
            // must be false when width/height change; otherwise old Position keys keep the
            // old centre/scroll path and the new-size text renders misaligned.
            var sameFormat = (Number(previousBuild.width) || 1920) === (Number(build.width) || 1920) && (Number(previousBuild.height) || 1080) === (Number(build.height) || 1080);
            preserveScroll = sameFormat && String(previousBuild.mode || "Auto") === String(build.mode || "Auto") && Number(previousBuild.duration || 5) === Number(build.duration || 5);
        } catch (preserveErr) { preserveScroll = false; }
        CSB_render(comp, doc, preserveScroll);
        comp.openInViewer();
        return CSB_ok({ name:comp.name, id:comp.id, version:CSB_VERSION });
    } catch (err) {
        return CSB_error(err.message || err);
    } finally { app.endUndoGroup(); }
}

function CSB_loadSelected() {
    try {
        var comp = app.project.activeItem;
        if (!(comp && comp instanceof CompItem && String(comp.comment).indexOf(CSB_META) === 0)) throw new Error("Select a managed Credit Screen Builder composition first.");
        return CSB_ok({ document:CSB_parse(String(comp.comment).substring(CSB_META.length)), id:comp.id, name:comp.name });
    } catch (err) { return CSB_error(err.message || err); }
}

function CSB_creditCompInfo(comp) {
    if (!(comp && comp instanceof CompItem)) return null;
    try {
        var comment = String(comp.comment || "");
        if (comment.indexOf(CSB_META) !== 0) return null;
        var doc = CSB_parse(comment.substring(CSB_META.length));
        var build = doc.build || {};
        return { id:comp.id, name:comp.name, blocks:(doc.blocks || []).length, width:Number(build.width) || 1920, height:Number(build.height) || 1080, fps:Number(build.fps) || 25 };
    } catch (err) { return null; }
}

function CSB_listCreditComps() {
    try {
        var comps = [];
        var activeId = null;
        var i, item, info;
        for (i = 1; i <= app.project.numItems; i++) {
            item = app.project.item(i);
            info = CSB_creditCompInfo(item);
            if (info) comps.push(info);
        }
        var activeInfo = CSB_creditCompInfo(app.project.activeItem);
        if (activeInfo) activeId = activeInfo.id;
        comps.sort(function(a, b) {
            var an = String(a.name).toLowerCase(), bn = String(b.name).toLowerCase();
            return an < bn ? -1 : (an > bn ? 1 : 0);
        });
        return CSB_ok({ activeId:activeId, comps:comps });
    } catch (err) { return CSB_error(err.message || err); }
}

function CSB_loadComp(id) {
    try {
        var comp = CSB_findCompById(id);
        if (!(comp && comp instanceof CompItem && String(comp.comment || "").indexOf(CSB_META) === 0)) throw new Error("That Credit Screen Builder composition no longer exists.");
        var doc = CSB_parse(String(comp.comment).substring(CSB_META.length));
        CSB_selectProjectComp(comp);
        try { comp.openInViewer(); } catch (ignoreOpen) {}
        return CSB_ok({ document:doc, id:comp.id, name:comp.name });
    } catch (err) { return CSB_error(err.message || err); }
}

function CSB_getFonts() {
    try {
        var all = app.fonts && app.fonts.allFonts ? app.fonts.allFonts : [];
        var out = [];
        var seen = {};
        var i, j, font, ps, family, style;
        for (i = 0; i < all.length; i++) {
            for (j = 0; j < all[i].length; j++) {
                font = all[i][j];
                ps = String(font.postScriptName || "");
                if (!ps || seen[ps]) continue;
                seen[ps] = true;
                family = String(font.familyName || "");
                style = String(font.styleName || "");
                out.push({ displayName:family + (style ? " - " + style : ""), familyName:family, styleName:style, postScriptName:ps });
            }
        }
        out.sort(function(a,b){ return a.displayName.toLowerCase() < b.displayName.toLowerCase() ? -1 : 1; });
        return CSB_ok({ fonts:out });
    } catch (err) { return CSB_error(err.message || err); }
}
function CSB_ping() { return CSB_ok({ version:CSB_VERSION }); }

function CSB_selectManagedComp(id) {
    try {
        var comp = CSB_findCompById(id);
        if (!(comp && comp instanceof CompItem && String(comp.comment).indexOf(CSB_META) === 0)) return CSB_error("The managed Credit Screen Builder composition no longer exists.");
        CSB_selectProjectComp(comp);
        return CSB_ok({ id:comp.id, name:comp.name, selected:true });
    } catch (err) { return CSB_error(err.message || err); }
}
