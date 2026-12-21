"use strict";
module.exports = dataUriToBuffer;

/**
 * Read a data uri string into a buffer.
 *
 * @param {string} dataUri The data uri.
 * @returns {Buffer}
 *
 * @private
 */
function dataUriToBuffer(dataUri) {
  const commaIndex = dataUri.indexOf(",");
  const header = dataUri.slice(0, commaIndex);
  const data = dataUri.slice(commaIndex + 1);
  const isBase64 = header.split(";").some((part) => part.toLowerCase() === "base64");
  if (isBase64) {
    return Buffer.from(data, "base64");
  }
  return Buffer.from(data, "utf8");
}
