try { (Map.prototype as any).values = function () { return ["patched"]; }; console.log("assigned"); } catch (e) { console.log(String(e)); }
