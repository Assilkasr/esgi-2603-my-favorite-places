import { getDistance } from "./getDistance";

describe("getDistance", () => {
  it("retourne 0 pour deux points identiques", () => {
    const point = { lat: 48.8566, lng: 2.3522 };
    expect(getDistance(point, point)).toBeCloseTo(0, 5);
  });

  it("est symétrique : distance(A→B) === distance(B→A)", () => {
    const paris = { lat: 48.8566, lng: 2.3522 };
    const lyon = { lat: 45.764, lng: 4.8357 };
    expect(getDistance(paris, lyon)).toBeCloseTo(getDistance(lyon, paris), 5);
  });

  it("retourne toujours une valeur positive", () => {
    const paris = { lat: 48.8566, lng: 2.3522 };
    const lyon = { lat: 45.764, lng: 4.8357 };
    expect(getDistance(paris, lyon)).toBeGreaterThan(0);
  });

  it("calcule correctement la distance Paris → Lyon (≈ 392 km)", () => {
    const paris = { lat: 48.8566, lng: 2.3522 };
    const lyon = { lat: 45.764, lng: 4.8357 };
    const distance = getDistance(paris, lyon);
    expect(distance).toBeGreaterThanOrEqual(388);
    expect(distance).toBeLessThanOrEqual(396);
  });

  it("calcule correctement la distance Paris → Marseille (≈ 661 km)", () => {
    const paris = { lat: 48.8566, lng: 2.3522 };
    const marseille = { lat: 43.2965, lng: 5.3698 };
    const distance = getDistance(paris, marseille);
    expect(distance).toBeGreaterThanOrEqual(656);
    expect(distance).toBeLessThanOrEqual(666);
  });
});
