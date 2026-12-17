"use strict";
const forEachTextureInMaterial = require("../../lib/forEachTextureInMaterial");

describe("forEachTextureInMaterial", function () {
  it("visits texture infos defined by material extensions", function () {
    const material = {
      extensions: {
        KHR_materials_anisotropy: {
          anisotropyTexture: { index: 1 },
        },
        KHR_materials_clearcoat: {
          clearcoatTexture: { index: 2 },
          clearcoatRoughnessTexture: { index: 3 },
          clearcoatNormalTexture: { index: 4 },
        },
        KHR_materials_sheen: {
          sheenColorTexture: { index: 5 },
          sheenRoughnessTexture: { index: 6 },
        },
        KHR_materials_volume: {
          thicknessTexture: { index: 7 },
        },
        KHR_materials_iridescence: {
          iridescenceTexture: { index: 8 },
          iridescenceThicknessTexture: { index: 9 },
        },
        KHR_materials_diffuse_transmission: {
          diffuseTransmissionTexture: { index: 10 },
          diffuseTransmissionColorTexture: { index: 11 },
        },
      },
    };

    const visited = [];
    forEachTextureInMaterial(material, function (index, textureInfo) {
      visited.push({ index: index, textureInfo: textureInfo });
    });

    expect(visited.map((entry) => entry.index)).toEqual([
      1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11,
    ]);
    expect(visited[0].textureInfo).toBe(
      material.extensions.KHR_materials_anisotropy.anisotropyTexture,
    );
  });

  it("stops iterating when the handler returns a value", function () {
    const material = {
      extensions: {
        KHR_materials_clearcoat: {
          clearcoatTexture: { index: 1 },
          clearcoatRoughnessTexture: { index: 2 },
        },
      },
    };

    let count = 0;
    const result = forEachTextureInMaterial(material, function (index) {
      count++;
      if (index === 1) {
        return "found";
      }
    });

    expect(result).toBe("found");
    expect(count).toBe(1);
  });
});
