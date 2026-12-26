const fs = require("fs");
const path = require("path");

/**
 * Resolves `#include <relative.glsl>` directives cleanly for Three.js shaders in Webpack.
 */
function resolveIncludes(source, fileDir, seen = new Set()) {
  return source.replace(/^\s*#include\s+([^\s<>"]+)/gm, (_match, relPath) => {
    const targetPath = path.resolve(fileDir, relPath);
    if (seen.has(targetPath) || !fs.existsSync(targetPath)) {
      return "";
    }
    seen.add(targetPath);
    const content = fs.readFileSync(targetPath, "utf8");
    return resolveIncludes(content, path.dirname(targetPath), seen);
  });
}

module.exports = function glslLoader(source) {
  const expanded = resolveIncludes(source, path.dirname(this.resourcePath));
  return `export default ${JSON.stringify(expanded)};`;
};
