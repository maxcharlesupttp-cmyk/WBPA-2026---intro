export class CameraRig {
  constructor(options = {}) {
    this.position = { x: options.x ?? 0, y: options.y ?? 1.5, z: options.z ?? 12 };
    this.target = { x: options.tx ?? 0, y: options.ty ?? 0.5, z: options.tz ?? 0 };
    this.fov = options.fov ?? 45;
    this.shakeIntensity = 0;
    this.chromaticSplit = 0; // Mirrors the mid-transition optical/lens shift in the logo sequence
  }

  setPose(pos, target) {
    if (pos) Object.assign(this.position, pos);
    if (target) Object.assign(this.target, target);
  }

  lerpTo(goalPos, goalTarget, alpha = 0.08) {
    this.position.x += (goalPos.x - this.position.x) * alpha;
    this.position.y += (goalPos.y - this.position.y) * alpha;
    this.position.z += (goalPos.z - this.position.z) * alpha;

    this.target.x += (goalTarget.x - this.target.x) * alpha;
    this.target.y += (goalTarget.y - this.target.y) * alpha;
    this.target.z += (goalTarget.z - this.target.z) * alpha;
  }

  update(elapsedSeconds, progress = 0) {
    // Smooth pull-back from studio/water-tower framing to full shield reveal
    const zPos = 13 - Math.min(progress * 6.5, 6.5);
    const yPos = 1.6 - Math.min(progress * 1.4, 1.4);

    this.position.z = zPos;
    this.position.y = yPos + Math.sin(elapsedSeconds * 1.2) * 0.06;
    this.position.x = Math.sin(elapsedSeconds * 0.7) * 0.15;

    // Optical/chromatic pulse around the studio-to-shield transition (~55%-70% of timeline)
    const transitionPeak = Math.exp(-Math.pow((progress - 0.62) / 0.08, 2));
    this.chromaticSplit = transitionPeak * 12;
  }

  getViewProjection2D(width, height) {
    const scale = (height * 0.65) / Math.max(this.position.z, 2);
    return {
      cx: width * 0.5 - (this.position.x - this.target.x) * scale,
      cy: height * 0.46 - (this.position.y - this.target.y) * scale,
      scale,
      fov: this.fov,
      chromaticSplit: this.chromaticSplit
    };
  }
}
