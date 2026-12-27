/* ===== StickGen Articulated 2D Animation Engine =====
   Shared renderer for Hero Preview, 2D Player, Cast Studio, and Text Video presenter. */
(() => {
  'use strict';

  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, t) => a + (b - a) * t;

  function shadeHex(hex, amt) {
    if (!hex || typeof hex !== 'string' || !hex.startsWith('#')) return hex || '#1f232b';
    let h = hex.slice(1);
    if (h.length === 3) h = h.split('').map(c => c + c).join('');
    const num = parseInt(h, 16);
    if (Number.isNaN(num)) return hex;
    const r = clamp(((num >> 16) & 255) + amt, 0, 255);
    const g = clamp(((num >> 8) & 255) + amt, 0, 255);
    const b = clamp((num & 255) + amt, 0, 255);
    return `rgb(${r},${g},${b})`;
  }

  // Draws a tapered limb segment with optional subtle ink outline for crisp figure-ground contrast
  function drawSegment(ctx, x1, y1, x2, y2, w1, w2, fill, outline, outlineW) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    if (len < 0.001) return;
    const nx = -dy / len;
    const ny = dx / len;
    const r1 = w1 * 0.5;
    const r2 = w2 * 0.5;
    const angle = Math.atan2(dy, dx);

    const trace = () => {
      ctx.beginPath();
      ctx.moveTo(x1 + nx * r1, y1 + ny * r1);
      ctx.lineTo(x2 + nx * r2, y2 + ny * r2);
      ctx.arc(x2, y2, r2, angle + Math.PI / 2, angle - Math.PI / 2, true);
      ctx.lineTo(x1 - nx * r1, y1 - ny * r1);
      ctx.arc(x1, y1, r1, angle - Math.PI / 2, angle + Math.PI / 2, true);
      ctx.closePath();
    };

    if (outline && outlineW > 0) {
      trace();
      ctx.lineWidth = outlineW;
      ctx.strokeStyle = outline;
      ctx.lineJoin = 'round';
      ctx.stroke();
    }
    trace();
    ctx.fillStyle = fill;
    ctx.fill();
  }

  // Draws a rounded capsule stroke (for classic stickman limbs) with subtle inner rim
  function drawLimb(ctx, x1, y1, x2, y2, width, color, outlineColor) {
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    if (outlineColor) {
      ctx.strokeStyle = outlineColor;
      ctx.lineWidth = width + Math.max(2, width * 0.28);
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    }
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }

  function drawHand(ctx, x, y, angle, size, color, outline, pose) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.fillStyle = color;
    ctx.strokeStyle = outline || color;
    ctx.lineWidth = Math.max(1.2, size * 0.18);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    if (pose === 'fist') {
      ctx.beginPath();
      ctx.arc(0, size * 0.25, size * 0.72, 0, Math.PI * 2);
      ctx.fill();
      if (outline) ctx.stroke();
    } else if (pose === 'point') {
      // Palm
      ctx.beginPath();
      ctx.arc(0, size * 0.2, size * 0.56, 0, Math.PI * 2);
      ctx.fill();
      if (outline) ctx.stroke();
      // Pointing finger
      drawLimb(ctx, 0, size * 0.2, 0, size * 1.45, size * 0.38, color, outline);
    } else {
      // Relaxed open palm with thumb
      ctx.beginPath();
      ctx.ellipse(0, size * 0.38, size * 0.56, size * 0.68, 0, 0, Math.PI * 2);
      ctx.fill();
      if (outline) ctx.stroke();
      drawLimb(ctx, size * 0.42, size * 0.1, size * 0.78, size * 0.55, size * 0.3, color, outline);
    }
    ctx.restore();
  }

  function drawShoe(ctx, x, y, dir, size, color, outline, liftAngle) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(liftAngle || 0);
    ctx.fillStyle = color;
    ctx.strokeStyle = outline || color;
    ctx.lineWidth = Math.max(1.3, size * 0.12);
    ctx.beginPath();
    ctx.moveTo(-size * 0.42, -size * 0.22);
    ctx.lineTo(size * 0.38, -size * 0.22);
    ctx.quadraticCurveTo(size * 1.08, -size * 0.08, size * 1.04, size * 0.28);
    ctx.lineTo(-size * 0.46, size * 0.28);
    ctx.quadraticCurveTo(-size * 0.56, 0, -size * 0.42, -size * 0.22);
    ctx.closePath();
    ctx.fill();
    if (outline) ctx.stroke();
    // Crisp sole accent
    ctx.fillStyle = 'rgba(255,255,255,0.28)';
    ctx.fillRect(-size * 0.4, size * 0.12, size * 1.38, Math.max(1.2, size * 0.11));
    ctx.restore();
  }

  function computeActionPose(action, t, expression, opts = {}) {
    const a = String(action || 'idle').toLowerCase();
    const fast = a === 'run' || a === 'running';
    const walking = a === 'walk' || a === 'walking' || fast;
    const freq = fast ? 11.5 : 5.6;
    const w = Math.sin(t * freq);
    const wCos = Math.cos(t * freq);

    // Angle convention: 0 = straight down, positive = forward (+x), negative = back (-x)
    const p = {
      lean: 0,
      hipY: 0,       // positive = crouch down, negative = jump up
      headNod: 0,
      headTilt: 0,
      headShiftX: 0,
      lHip: -0.06, lKnee: 0.1,
      rHip: 0.08,  rKnee: 0.12,
      lSh: -0.22,  lEl: -0.35,
      rSh: 0.22,   rEl: -0.35,
      mouth: 0,    // 0..1 open
      smile: 0.25, // -1..1
      expr: expression || 'neutral',
      handL: 'open',
      handR: 'open',
      blink: ((t + (opts.seed || 0) * 0.91) % 3.4) < 0.13,
      lookX: 0.25,
      lookY: 0,
      smearR: false,
      smearL: false,
      bounceShadow: 0
    };

    // Subtle organic breathing on every pose
    const breath = Math.sin(t * 2.2 + (opts.seed || 0));
    p.hipY += breath * 0.012;
    p.lSh += breath * 0.03;
    p.rSh -= breath * 0.03;
    p.headNod += breath * 0.025;

    if (walking) {
      const stride = fast ? 0.85 : 0.56;
      const lift = fast ? 1.15 : 0.68;
      p.lean = fast ? 0.24 : 0.09;
      p.hipY = fast ? -Math.abs(wCos) * 0.14 : Math.abs(wCos) * 0.045 - 0.02;
      p.bounceShadow = fast ? Math.max(0, wCos) * 0.35 : 0;

      p.lHip = w * stride;
      p.lKnee = Math.max(0.08, -wCos * lift + (w < 0 ? 0.22 : 0.08));
      p.rHip = -w * stride;
      p.rKnee = Math.max(0.08, wCos * lift + (w > 0 ? 0.22 : 0.08));

      p.lSh = -w * (fast ? 0.95 : 0.52);
      p.lEl = fast ? -1.4 : -0.58;
      p.rSh = w * (fast ? 0.95 : 0.52);
      p.rEl = fast ? -1.4 : -0.58;
      p.headNod = Math.sin(t * freq * 2) * 0.04;
      p.lookX = 0.65;
      if (fast) { p.handL = 'fist'; p.handR = 'fist'; }
    } else if (a === 'talk' || a === 'talking') {
      const g1 = Math.sin(t * 4.4);
      const g2 = Math.sin(t * 7.2 + 0.8);
      p.lean = 0.04;
      p.headNod = Math.sin(t * 5.2) * 0.06;
      p.headTilt = Math.sin(t * 2.1) * 0.04;
      p.mouth = Math.max(0.08, Math.abs(Math.sin(t * 13)) * (Math.sin(t * 3.8) > -0.65 ? 0.9 : 0.15));
      p.rSh = 0.72 + g1 * 0.28;
      p.rEl = -1.25 + g2 * 0.35;
      p.lSh = -0.35 - g1 * 0.15;
      p.lEl = -0.75 + Math.cos(t * 3.5) * 0.2;
      p.lHip = -0.09; p.rHip = 0.12;
      p.lookX = 0.45;
    } else if (a === 'wave' || a === 'waving') {
      p.lean = -0.04;
      p.rSh = 2.45 + Math.sin(t * 8.5) * 0.24;
      p.rEl = -0.55 - Math.sin(t * 8.5) * 0.36;
      p.lSh = -0.25; p.lEl = -0.45;
      p.headTilt = -0.08 + Math.sin(t * 4.2) * 0.04;
      p.smile = 0.85;
      p.expr = 'happy';
      p.smearR = true;
      p.lookX = 0.2;
    } else if (a === 'point' || a === 'pointing') {
      p.lean = 0.07;
      p.rSh = 1.52 + Math.sin(t * 3) * 0.05;
      p.rEl = -0.08;
      p.handR = 'point';
      p.lSh = -0.28; p.lEl = -0.62;
      p.headNod = -0.04;
      p.lookX = 0.9;
      p.lHip = -0.14; p.rHip = 0.16;
    } else if (a === 'think' || a === 'thinking') {
      p.lean = 0.05;
      p.headTilt = 0.12;
      p.headNod = 0.12;
      p.rSh = 0.82;
      p.rEl = -2.28 + Math.sin(t * 2) * 0.05;
      p.lSh = 0.15;
      p.lEl = -1.35;
      p.expr = 'thinking';
      p.smile = -0.05;
      p.lookX = 0.2; p.lookY = -0.65;
    } else if (a === 'surprised') {
      const hop = Math.abs(Math.sin(Math.min((t % 2.4) * 3.8, Math.PI)));
      p.hipY = -hop * 0.24;
      p.bounceShadow = hop * 0.55;
      p.lean = -0.08;
      p.lSh = -2.35; p.lEl = -0.55;
      p.rSh = 2.35; p.rEl = -0.55;
      p.lHip = -0.22; p.lKnee = 0.35;
      p.rHip = 0.22; p.rKnee = 0.35;
      p.mouth = 0.95;
      p.expr = 'surprised';
      p.blink = false;
    } else if (a === 'happy' || a === 'laugh' || a === 'celebrate') {
      const hop = Math.abs(Math.sin(t * 6.4));
      p.hipY = -hop * 0.18;
      p.bounceShadow = hop * 0.45;
      p.lSh = -2.55 + Math.sin(t * 6.4) * 0.22;
      p.lEl = -0.35;
      p.rSh = 2.55 - Math.sin(t * 6.4) * 0.22;
      p.rEl = -0.35;
      p.lHip = -0.18; p.rHip = 0.18;
      p.lKnee = hop * 0.3; p.rKnee = hop * 0.3;
      p.headNod = -0.08 + Math.sin(t * 10) * 0.05;
      p.smile = 1;
      p.mouth = a === 'laugh' ? 0.5 + Math.abs(Math.sin(t * 12)) * 0.45 : 0.25;
      p.expr = 'happy';
    } else if (a === 'sad') {
      p.lean = 0.2;
      p.hipY = 0.06;
      p.headNod = 0.34;
      p.lSh = -0.1; p.lEl = -0.22;
      p.rSh = 0.1; p.rEl = -0.22;
      p.smile = -0.8;
      p.expr = 'sad';
      p.lookY = 0.55;
    } else if (a === 'angry') {
      const shake = Math.sin(t * 28) * 0.04;
      p.lean = 0.14;
      p.headShiftX = shake;
      p.lSh = 0.72; p.lEl = -1.65;
      p.rSh = 0.72; p.rEl = -1.65;
      p.handL = 'fist'; p.handR = 'fist';
      p.lHip = -0.2; p.rHip = 0.2;
      p.lKnee = 0.22; p.rKnee = 0.22;
      p.smile = -0.7;
      p.mouth = 0.2 + Math.abs(Math.sin(t * 9)) * 0.2;
      p.expr = 'angry';
    } else if (a === 'clap') {
      const cl = Math.abs(Math.sin(t * 9.5));
      p.lSh = 1.05 - cl * 0.2; p.lEl = -1.15 - cl * 0.35;
      p.rSh = 1.05 + cl * 0.2; p.rEl = -1.15 + cl * 0.35;
      p.smile = 0.9;
      p.expr = 'happy';
      p.headNod = Math.sin(t * 9.5) * 0.06;
    } else if (a === 'nod') {
      p.headNod = Math.sin(t * 7.2) * 0.28;
      p.smile = 0.35;
    } else if (a === 'shake head') {
      p.headShiftX = Math.sin(t * 8.5) * 0.28;
      p.headTilt = Math.sin(t * 8.5) * 0.08;
    } else if (a === 'type') {
      p.lean = 0.14;
      p.headNod = 0.22;
      p.lSh = 0.65; p.lEl = -1.35 + Math.sin(t * 17) * 0.12;
      p.rSh = 0.65; p.rEl = -1.35 + Math.cos(t * 19) * 0.12;
    } else if (a === 'write') {
      p.lean = 0.16;
      p.headNod = 0.26;
      p.rSh = 0.72; p.rEl = -1.25 + Math.sin(t * 12) * 0.12;
      p.lSh = 0.45; p.lEl = -1.1;
    } else if (a === 'sit' || a === 'sitting') {
      p.hipY = 0.34;
      p.lean = 0.03;
      p.lHip = 1.48; p.lKnee = -1.48;
      p.rHip = 1.42; p.rKnee = -1.42;
      p.lSh = 0.28; p.lEl = -0.92;
      p.rSh = 0.32; p.rEl = -0.92;
    } else if (a === 'sleep') {
      p.hipY = 0.34;
      p.lean = 0.18;
      p.lHip = 1.48; p.lKnee = -1.48;
      p.rHip = 1.42; p.rKnee = -1.42;
      p.headNod = 0.52 + Math.sin(t * 1.4) * 0.06;
      p.blink = true;
      p.mouth = 0.15 + Math.max(0, Math.sin(t * 1.4)) * 0.22;
    } else if (a === 'fall') {
      const k = Math.min(1, (t % 2.4) * 1.6);
      p.lean = lerp(0, 1.35, k * k);
      p.hipY = lerp(0, 0.55, k * k);
      p.lSh = -2.1; p.rSh = 2.2;
      p.lHip = -0.4; p.rHip = 0.6;
      p.expr = 'surprised';
      p.mouth = 0.85;
    }

    // Apply explicit expression overrides when not strongly set by action
    if (expression === 'happy') { p.smile = 0.9; p.expr = 'happy'; }
    else if (expression === 'sad') { p.smile = -0.75; p.expr = 'sad'; }
    else if (expression === 'angry') { p.smile = -0.65; p.expr = 'angry'; }
    else if (expression === 'surprised') { p.mouth = Math.max(p.mouth, 0.82); p.expr = 'surprised'; p.blink = false; }
    else if (expression === 'thinking') { p.expr = 'thinking'; }

    // Apply Cast Studio joint pose overrides (degrees)
    if (opts.rigPose) {
      const rp = opts.rigPose;
      p.lean += (Number(rp.torso) || 0) * Math.PI / 180;
      p.headTilt += (Number(rp.head) || 0) * Math.PI / 180;
      p.lSh += -(Number(rp.leftArm) || 0) * Math.PI / 180;
      p.rSh += (Number(rp.rightArm) || 0) * Math.PI / 180;
      p.lEl += -(Number(rp.leftElbow) || 0) * Math.PI / 180;
      p.rEl += -(Number(rp.rightElbow) || 0) * Math.PI / 180;
      const spread = (Number(rp.legSpread) || 0) * Math.PI / 180;
      p.lHip -= spread * 0.5;
      p.rHip += spread * 0.5;
    }

    if (opts.handPose) { p.handL = opts.handPose; p.handR = opts.handPose; }
    if (opts.mouthOverride !== undefined) p.mouth = Math.max(p.mouth, opts.mouthOverride);
    if (opts.sit) {
      p.hipY = 0.34;
      p.lHip = 1.48; p.lKnee = -1.48;
      p.rHip = 1.42; p.rKnee = -1.42;
    }

    return p;
  }

  function drawFace(ctx, r, p, opts) {
    const ink = opts.faceInk || '#181a1f';
    const isRobot = opts.kind === 'robot';
    const eyeY = -r * 0.08 + p.lookY * r * 0.08;
    const eyeSpacing = r * 0.34;
    const shiftX = r * 0.14 + p.lookX * r * 0.12 + p.headShiftX * r * 0.25;

    if (isRobot) {
      // Glowing rounded visor
      ctx.fillStyle = '#0e131b';
      ctx.beginPath();
      ctx.roundRect(-r * 0.66 + shiftX * 0.3, -r * 0.42, r * 1.32, r * 0.56, r * 0.24);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.2)';
      ctx.lineWidth = Math.max(1.2, r * 0.06);
      ctx.stroke();

      const led = p.expr === 'angry' ? '#ff5757' : p.expr === 'happy' ? '#ffd166' : '#5de0e6';
      ctx.fillStyle = led;
      ctx.shadowColor = led;
      ctx.shadowBlur = r * 0.25;
      for (const side of [-1, 1]) {
        const ex = shiftX * 0.5 + side * r * 0.28;
        const ey = -r * 0.14;
        if (p.blink) {
          ctx.fillRect(ex - r * 0.12, ey - r * 0.03, r * 0.24, r * 0.06);
        } else if (p.expr === 'happy') {
          ctx.strokeStyle = led;
          ctx.lineWidth = Math.max(2, r * 0.1);
          ctx.beginPath();
          ctx.arc(ex, ey + r * 0.06, r * 0.12, Math.PI * 1.15, Math.PI * 1.85);
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.arc(ex, ey, r * (p.expr === 'surprised' ? 0.14 : 0.11), 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.shadowBlur = 0;
      // Mouth speaker bars
      ctx.fillStyle = led;
      const bars = p.mouth > 0.12 ? 3 : 1;
      for (let i = -1; i <= 1; i++) {
        const bh = (bars === 1 ? 0.08 : 0.08 + p.mouth * (i === 0 ? 0.16 : 0.09)) * r;
        ctx.fillRect(shiftX * 0.4 + i * r * 0.2 - r * 0.06, r * 0.36 - bh / 2, r * 0.12, bh);
      }
      return;
    }

    // Human / stickman expressive eyes
    for (const side of [-1, 1]) {
      const ex = shiftX + side * eyeSpacing;
      if (p.blink) {
        ctx.strokeStyle = ink;
        ctx.lineWidth = Math.max(1.8, r * 0.09);
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(ex - r * 0.12, eyeY);
        ctx.quadraticCurveTo(ex, eyeY + r * 0.07, ex + r * 0.12, eyeY);
        ctx.stroke();
      } else {
        const eyeR = r * (p.expr === 'surprised' ? 0.17 : 0.13);
        ctx.fillStyle = opts.isPureStickman && opts.darkStickman ? '#f4f3ef' : '#ffffff';
        if (!opts.isPureStickman) {
          ctx.beginPath();
          ctx.ellipse(ex, eyeY, eyeR * 0.92, eyeR * 1.1, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = 'rgba(0,0,0,0.18)';
          ctx.lineWidth = Math.max(0.8, r * 0.03);
          ctx.stroke();
        }
        ctx.fillStyle = opts.isPureStickman && opts.darkStickman ? '#f4f3ef' : ink;
        const pupilR = opts.isPureStickman ? r * 0.115 : eyeR * 0.56;
        ctx.beginPath();
        ctx.ellipse(ex + p.lookX * r * 0.04, eyeY + p.lookY * r * 0.04, pupilR * 0.92, pupilR * 1.15, 0, 0, Math.PI * 2);
        ctx.fill();
        if (!opts.isPureStickman) {
          // Tiny catchlight sparkle
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(ex + pupilR * 0.3, eyeY - pupilR * 0.35, pupilR * 0.3, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Expressive eyebrows
      const browY = eyeY - r * (p.expr === 'surprised' ? 0.34 : 0.24);
      const tilt = p.expr === 'angry' ? side * -0.14 : p.expr === 'sad' ? side * 0.13 : p.expr === 'thinking' && side === 1 ? -0.1 : 0;
      ctx.strokeStyle = opts.browColor || (opts.isPureStickman && opts.darkStickman ? '#f4f3ef' : ink);
      ctx.lineWidth = Math.max(1.8, r * 0.095);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(ex - r * 0.16, browY - tilt * r);
      ctx.quadraticCurveTo(ex, browY - r * 0.05, ex + r * 0.16, browY + tilt * r);
      ctx.stroke();
    }

    // Subtle rosy cheeks when smiling
    if (!opts.isPureStickman && p.smile > 0.4) {
      ctx.fillStyle = 'rgba(240, 100, 72, 0.24)';
      ctx.beginPath();
      ctx.ellipse(shiftX - r * 0.44, r * 0.2, r * 0.16, r * 0.09, 0, 0, Math.PI * 2);
      ctx.ellipse(shiftX + r * 0.44, r * 0.2, r * 0.16, r * 0.09, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Nose for non-stickman humans
    if (!opts.isPureStickman) {
      ctx.strokeStyle = shadeHex(opts.skin || '#d4a373', -35);
      ctx.lineWidth = Math.max(1.4, r * 0.06);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(shiftX, r * 0.04);
      ctx.quadraticCurveTo(shiftX + r * 0.12, r * 0.16, shiftX, r * 0.21);
      ctx.stroke();
    }

    // Mouth
    const mx = shiftX * 0.85;
    const my = r * 0.36;
    const mColor = opts.isPureStickman && opts.darkStickman ? '#f4f3ef' : ink;
    ctx.strokeStyle = mColor;
    ctx.fillStyle = '#4a1718';
    ctx.lineWidth = Math.max(1.8, r * 0.09);
    ctx.lineCap = 'round';

    if (p.mouth > 0.16) {
      const mw = r * (p.expr === 'surprised' ? 0.19 : 0.24);
      const mh = r * (0.09 + p.mouth * 0.22);
      ctx.beginPath();
      ctx.ellipse(mx, my, mw, mh, 0, 0, Math.PI * 2);
      ctx.fill();
      if (p.expr === 'happy' || p.mouth > 0.35) {
        // Upper teeth gleam
        ctx.save();
        ctx.clip();
        ctx.fillStyle = '#f8f8f5';
        ctx.fillRect(mx - mw, my - mh, mw * 2, mh * 0.45);
        // Tongue hint
        ctx.fillStyle = '#e06666';
        ctx.beginPath();
        ctx.ellipse(mx, my + mh * 0.82, mw * 0.65, mh * 0.45, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.strokeStyle = mColor;
      ctx.lineWidth = Math.max(1.6, r * 0.075);
      ctx.beginPath();
      ctx.ellipse(mx, my, mw, mh, 0, 0, Math.PI * 2);
      ctx.stroke();
    } else if (p.smile > 0.15) {
      ctx.beginPath();
      ctx.arc(mx, my - r * 0.12, r * (0.2 + p.smile * 0.12), 0.32, Math.PI - 0.32);
      ctx.stroke();
    } else if (p.smile < -0.15) {
      ctx.beginPath();
      ctx.arc(mx, my + r * 0.22, r * 0.22, Math.PI + 0.45, Math.PI * 2 - 0.45);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.moveTo(mx - r * 0.17, my);
      ctx.quadraticCurveTo(mx, my + (p.expr === 'thinking' ? -r * 0.04 : r * 0.03), mx + r * 0.17, my - (p.expr === 'thinking' ? r * 0.05 : 0));
      ctx.stroke();
    }
  }

  function drawHairAndAccessory(ctx, r, opts) {
    const hair = opts.hair || '#1c1816';
    const style = opts.hairStyle || 'short';
    const acc = opts.accessory || 'none';
    const clothes = opts.clothes || '#f06438';

    // Hair back layer drawn before face? Handled separately if needed; here draw top/sides
    if (!opts.isPureStickman && opts.kind !== 'robot' && opts.kind !== 'goat') {
      ctx.fillStyle = hair;
      if (style === 'afro') {
        ctx.beginPath();
        ctx.arc(0, -r * 0.18, r * 1.28, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = opts.skin;
        ctx.beginPath();
        ctx.arc(r * 0.06, r * 0.02, r * 0.9, 0, Math.PI * 2);
        ctx.fill();
      } else if (style === 'curly') {
        for (let a = Math.PI * 0.85; a <= Math.PI * 2.15; a += 0.42) {
          ctx.beginPath();
          ctx.arc(Math.cos(a) * r * 0.82, Math.sin(a) * r * 0.78 - r * 0.12, r * 0.34, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (style === 'mohawk') {
        ctx.beginPath();
        ctx.moveTo(-r * 0.25, -r * 0.85);
        ctx.quadraticCurveTo(0, -r * 1.65, r * 0.38, -r * 0.85);
        ctx.closePath();
        ctx.fill();
      } else if (style === 'bun') {
        ctx.beginPath();
        ctx.arc(-r * 0.45, -r * 0.95, r * 0.44, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(0, -r * 0.12, r * 1.03, Math.PI * 0.95, Math.PI * 2.08);
        ctx.quadraticCurveTo(0, -r * 0.45, -r * 1.0, -r * 0.05);
        ctx.fill();
      } else if (style === 'long' || style === 'braids' || style === 'wavy') {
        ctx.beginPath();
        ctx.arc(0, -r * 0.12, r * 1.04, Math.PI * 0.88, Math.PI * 2.12);
        ctx.quadraticCurveTo(r * 0.15, -r * 0.48, -r * 1.0, -r * 0.05);
        ctx.fill();
        // Side locks framing face
        drawLimb(ctx, -r * 0.88, -r * 0.1, -r * 0.95, r * (style === 'long' ? 1.25 : 1.0), r * 0.38, hair);
        drawLimb(ctx, r * 0.85, -r * 0.15, r * 0.96, r * (style === 'long' ? 1.15 : 0.92), r * 0.32, hair);
      } else if (style === 'bob') {
        ctx.beginPath();
        ctx.arc(0, -r * 0.1, r * 1.08, Math.PI * 0.85, Math.PI * 2.15);
        ctx.lineTo(r * 1.05, r * 0.65);
        ctx.lineTo(r * 0.72, r * 0.58);
        ctx.lineTo(r * 0.72, -r * 0.25);
        ctx.quadraticCurveTo(0, -r * 0.55, -r * 0.72, -r * 0.2);
        ctx.lineTo(-r * 0.72, r * 0.62);
        ctx.lineTo(-r * 1.05, r * 0.65);
        ctx.closePath();
        ctx.fill();
      } else if (style === 'covered') {
        ctx.beginPath();
        ctx.arc(0, -r * 0.06, r * 1.12, Math.PI * 0.72, Math.PI * 2.28);
        ctx.quadraticCurveTo(r * 0.9, r * 1.05, 0, r * 1.15);
        ctx.quadraticCurveTo(-r * 0.95, r * 1.05, -r * 1.04, r * 0.35);
        ctx.fill();
        ctx.fillStyle = opts.skin;
        ctx.beginPath();
        ctx.ellipse(r * 0.08, r * 0.06, r * 0.78, r * 0.82, 0, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Crisp stylized short hair sweep
        ctx.beginPath();
        ctx.arc(0, -r * 0.12, r * 1.04, Math.PI * 0.96, Math.PI * 2.08);
        ctx.quadraticCurveTo(r * 0.45, -r * 0.52, -r * 0.15, -r * 0.42);
        ctx.quadraticCurveTo(-r * 0.65, -r * 0.45, -r * 1.0, -r * 0.02);
        ctx.closePath();
        ctx.fill();
      }
    }

    // Accessories
    if (acc === 'cap') {
      ctx.fillStyle = clothes;
      ctx.beginPath();
      ctx.arc(0, -r * 0.16, r * 1.05, Math.PI, 0);
      ctx.closePath();
      ctx.fill();
      // Visor brim
      ctx.fillStyle = shadeHex(clothes, -25);
      ctx.beginPath();
      ctx.roundRect(r * 0.05, -r * 0.25, r * 1.32, r * 0.24, r * 0.12);
      ctx.fill();
    } else if (acc === 'helmet') {
      ctx.fillStyle = '#c2cdd8';
      ctx.beginPath();
      ctx.arc(0, -r * 0.1, r * 1.12, Math.PI * 0.95, Math.PI * 2.05);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#8d9baa';
      ctx.fillRect(-r * 1.08, -r * 0.16, r * 2.16, r * 0.14);
    } else if (acc === 'crown') {
      ctx.fillStyle = '#f2be35';
      ctx.strokeStyle = '#996c0a';
      ctx.lineWidth = Math.max(1.2, r * 0.06);
      ctx.beginPath();
      ctx.moveTo(-r * 0.68, -r * 0.78);
      ctx.lineTo(-r * 0.78, -r * 1.48);
      ctx.lineTo(-r * 0.28, -r * 1.08);
      ctx.lineTo(0, -r * 1.62);
      ctx.lineTo(r * 0.28, -r * 1.08);
      ctx.lineTo(r * 0.78, -r * 1.48);
      ctx.lineTo(r * 0.68, -r * 0.78);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (acc === 'glasses') {
      ctx.strokeStyle = '#1f2530';
      ctx.lineWidth = Math.max(1.8, r * 0.085);
      ctx.fillStyle = 'rgba(200,230,255,0.22)';
      for (const side of [-1, 1]) {
        const gx = r * 0.16 + side * r * 0.34;
        ctx.beginPath();
        ctx.roundRect(gx - r * 0.24, -r * 0.27, r * 0.48, r * 0.36, r * 0.1);
        ctx.fill();
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.moveTo(r * 0.06, -r * 0.1);
      ctx.lineTo(r * 0.26, -r * 0.1);
      ctx.stroke();
    } else if (acc === 'beard') {
      ctx.fillStyle = hair;
      ctx.beginPath();
      ctx.moveTo(-r * 0.62, r * 0.25);
      ctx.quadraticCurveTo(0, r * 1.18, r * 0.62, r * 0.25);
      ctx.quadraticCurveTo(0, r * 0.56, -r * 0.62, r * 0.25);
      ctx.fill();
    } else if (acc === 'headset' || opts.podcast) {
      ctx.strokeStyle = '#20242c';
      ctx.lineWidth = Math.max(3, r * 0.16);
      ctx.beginPath();
      ctx.arc(0, -r * 0.08, r * 1.08, Math.PI * 1.02, Math.PI * 1.98);
      ctx.stroke();
      ctx.fillStyle = '#252a34';
      ctx.beginPath();
      ctx.roundRect(-r * 1.18, -r * 0.22, r * 0.3, r * 0.56, r * 0.12);
      ctx.fill();
      ctx.fillStyle = '#f06438';
      ctx.fillRect(-r * 1.12, -r * 0.08, r * 0.14, r * 0.28);
      // Boom mic
      ctx.strokeStyle = '#1d2128';
      ctx.lineWidth = Math.max(1.5, r * 0.07);
      ctx.beginPath();
      ctx.moveTo(-r * 0.98, r * 0.24);
      ctx.quadraticCurveTo(-r * 0.55, r * 0.58, r * 0.15, r * 0.42);
      ctx.stroke();
      ctx.fillStyle = '#1d2128';
      ctx.beginPath();
      ctx.arc(r * 0.18, r * 0.42, r * 0.09, 0, Math.PI * 2);
      ctx.fill();
    } else if (acc === 'earrings') {
      ctx.strokeStyle = '#f2be35';
      ctx.lineWidth = Math.max(1.5, r * 0.07);
      ctx.beginPath();
      ctx.arc(-r * 0.95, r * 0.28, r * 0.12, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  /**
   * Main articulated character renderer.
   * Ground feet sit at (cx, groundY). Total character height ~ 280 * scale.
   */
  function drawCharacter(ctx, options = {}) {
    const {
      x = 0,
      y = 0,           // ground Y
      scale = 1,
      dir = 1,         // 1 facing right, -1 facing left
      kind = 'stickman',
      action = 'idle',
      expression = 'neutral',
      t = 0,
      skin = null,
      hair = null,
      clothes = null,
      accent = null,
      bodyType = 'average',
      hairStyle = null,
      outfitStyle = 'casual',
      accessory = 'none',
      handPose = null,
      rigPose = null,
      sit = false,
      podcast = false,
      mouthOverride = undefined,
      darkMode = false,
      seed = 0,
      prop = 'none',
      showShadow = true
    } = options;

    if (kind === 'goat') {
      drawAnimal(ctx, 'goat', x, y, scale * dir * 1.15, t, action);
      return;
    }

    const isPureStickman = kind === 'stickman';
    const isBoy = kind === 'boy';
    const isWoman = kind === 'human_woman';
    const isRobot = kind === 'robot';

    const p = computeActionPose(action, t, expression, { rigPose, handPose, sit, mouthOverride, seed });
    const sizeMul = isBoy ? 0.8 : 1;
    const S = scale * sizeMul;

    const palette = {
      skin: skin || (isRobot ? '#8c99a8' : isPureStickman ? (darkMode ? '#f4f3ef' : '#1b1d22') : isWoman ? '#d4a17a' : '#c68d61'),
      clothes: clothes || (isRobot ? '#4a5568' : isPureStickman ? (darkMode ? '#f4f3ef' : '#1b1d22') : isWoman ? '#c44b52' : isBoy ? '#d98324' : '#355c7d'),
      pants: isPureStickman ? (darkMode ? '#f4f3ef' : '#1b1d22') : isRobot ? '#374151' : '#262b35',
      shoe: isPureStickman ? (darkMode ? '#f4f3ef' : '#1b1d22') : isRobot ? '#1f2937' : '#1d1e22',
      hair: hair || (isWoman ? '#2a1d17' : '#1e1a18'),
      accent: accent || '#f06438',
      outline: isPureStickman ? (darkMode ? '#0b0c0f' : '#ffffff') : 'rgba(18, 20, 26, 0.72)'
    };

    const resolvedHairStyle = hairStyle || (isWoman ? 'long' : 'short');
    const shoulderW = isPureStickman ? 2 : bodyType === 'broad' ? 28 : bodyType === 'slim' ? 19 : bodyType === 'curvy' ? 22 : isWoman ? 21 : 25;
    const hipW = isPureStickman ? 2 : bodyType === 'curvy' ? 23 : bodyType === 'broad' ? 22 : bodyType === 'slim' ? 16 : isWoman ? 20 : 19;
    const thighLen = 58;
    const shinLen = 58;
    const torsoLen = 78;
    const upperArmLen = 44;
    const foreArmLen = 42;
    const headR = isPureStickman ? 31 : isBoy ? 33 : 29;
    const limbW = isPureStickman ? 11.5 : 15;

    ctx.save();
    ctx.translate(x, y);

    // Soft grounded contact shadow
    if (showShadow) {
      const shScale = clamp(1 - p.bounceShadow * 0.55, 0.45, 1.05);
      ctx.fillStyle = darkMode ? 'rgba(0,0,0,0.45)' : 'rgba(15,20,30,0.18)';
      ctx.beginPath();
      ctx.ellipse(0, 2, 46 * S * shScale, 10 * S * shScale, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.scale(dir * S, S);

    // Hip root position (feet planted at y = 0 when standing)
    const hipY = -(thighLen + shinLen - 6) + p.hipY * 110;
    const hipX = 0;

    const getLimbEnd = (ox, oy, a1, len1, a2, len2) => {
      const mx = ox + Math.sin(a1) * len1;
      const my = oy + Math.cos(a1) * len1;
      const ex = mx + Math.sin(a1 + a2) * len2;
      const ey = my + Math.cos(a1 + a2) * len2;
      return { mx, my, ex, ey };
    };

    // Subtle motion speed lines for fast runs/waves
    if (action === 'run' || action === 'running') {
      ctx.save();
      ctx.strokeStyle = darkMode ? 'rgba(255,255,255,0.22)' : 'rgba(25,30,40,0.16)';
      ctx.lineWidth = 2.6;
      ctx.lineCap = 'round';
      for (let i = 0; i < 3; i++) {
        const ly = hipY - 70 + i * 52 + Math.sin(t * 20 + i) * 6;
        const lx = -58 - ((t * 140 + i * 28) % 34);
        ctx.beginPath();
        ctx.moveTo(lx, ly);
        ctx.lineTo(lx - 26, ly);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Back leg
    const lLeg = getLimbEnd(hipX - (isPureStickman ? 3 : hipW * 0.45), hipY, p.lHip, thighLen, -p.lKnee, shinLen);
    if (isPureStickman) {
      drawLimb(ctx, hipX - 2, hipY, lLeg.mx, lLeg.my, limbW, shadeHex(palette.pants, darkMode ? -28 : 28), null);
      drawLimb(ctx, lLeg.mx, lLeg.my, lLeg.ex, lLeg.ey, limbW * 0.9, shadeHex(palette.pants, darkMode ? -28 : 28), null);
      drawLimb(ctx, lLeg.ex, lLeg.ey, lLeg.ex + 16, lLeg.ey + 1, limbW * 0.72, shadeHex(palette.shoe, darkMode ? -20 : 20), null);
    } else {
      drawSegment(ctx, hipX - hipW * 0.42, hipY, lLeg.mx, lLeg.my, 19, 15, shadeHex(palette.pants, -18), palette.outline, 1.5);
      drawSegment(ctx, lLeg.mx, lLeg.my, lLeg.ex, lLeg.ey, 15, 11.5, shadeHex(palette.pants, -18), palette.outline, 1.5);
      drawShoe(ctx, lLeg.ex, lLeg.ey + 2, dir, 16, shadeHex(palette.shoe, -10), palette.outline, -p.lHip * 0.25);
    }

    // Torso pivot
    ctx.save();
    ctx.translate(hipX, hipY);
    ctx.rotate(p.lean);

    const neckY = -torsoLen;
    const shoulderY = neckY + 12;

    // Back arm (left)
    const lArm = getLimbEnd(-shoulderW * 0.85, shoulderY, p.lSh, upperArmLen, -p.lEl, foreArmLen);
    if (isPureStickman) {
      drawLimb(ctx, 0, shoulderY, lArm.mx, lArm.my, limbW * 0.92, shadeHex(palette.clothes, darkMode ? -30 : 32), null);
      drawLimb(ctx, lArm.mx, lArm.my, lArm.ex, lArm.ey, limbW * 0.82, shadeHex(palette.clothes, darkMode ? -30 : 32), null);
      drawHand(ctx, lArm.ex, lArm.ey, -(p.lSh - p.lEl), 7.5, shadeHex(palette.skin, darkMode ? -30 : 30), null, p.handL);
    } else {
      drawSegment(ctx, -shoulderW * 0.85, shoulderY, lArm.mx, lArm.my, 14.5, 12, shadeHex(palette.clothes, -22), palette.outline, 1.4);
      drawSegment(ctx, lArm.mx, lArm.my, lArm.ex, lArm.ey, 11.5, 9.5, shadeHex(palette.skin, -18), palette.outline, 1.3);
      drawHand(ctx, lArm.ex, lArm.ey, -(p.lSh - p.lEl), 8.2, shadeHex(palette.skin, -18), palette.outline, p.handL);
    }

    // Front leg (drawn over hip so seated/walk overlaps cleanly)
    ctx.save();
    ctx.rotate(-p.lean);
    const rLeg = getLimbEnd(isPureStickman ? 3 : hipW * 0.4, 0, p.rHip, thighLen, -p.rKnee, shinLen);
    if (isPureStickman) {
      drawLimb(ctx, 2, 0, rLeg.mx, rLeg.my, limbW, palette.pants, null);
      drawLimb(ctx, rLeg.mx, rLeg.my, rLeg.ex, rLeg.ey, limbW * 0.9, palette.pants, null);
      drawLimb(ctx, rLeg.ex, rLeg.ey, rLeg.ex + 17, rLeg.ey + 1, limbW * 0.72, palette.shoe, null);
    } else {
      drawSegment(ctx, hipW * 0.36, 0, rLeg.mx, rLeg.my, 20, 15.5, palette.pants, palette.outline, 1.5);
      drawSegment(ctx, rLeg.mx, rLeg.my, rLeg.ex, rLeg.ey, 15.5, 12, palette.pants, palette.outline, 1.5);
      drawShoe(ctx, rLeg.ex, rLeg.ey + 2, dir, 17, palette.shoe, palette.outline, -p.rHip * 0.25);
    }
    ctx.restore();

    // Flowing scarf / cape accent behind torso for personality
    if (accessory === 'scarf') {
      const sway = Math.sin(t * 5.2) * 14;
      drawLimb(ctx, -6, neckY + 8, -28 + sway * 0.5, neckY + 46, 12, palette.accent, palette.outline);
      drawLimb(ctx, -28 + sway * 0.5, neckY + 46, -42 + sway, neckY + 76, 10, palette.accent, palette.outline);
    }

    // Torso
    if (isPureStickman) {
      // Sleek tapered animator's spine
      drawSegment(ctx, 0, neckY + 2, 0, 2, limbW * 1.15, limbW * 1.0, palette.clothes, null, 0);
      // Small energetic vermilion scarf/tie dot if pure stickman hero look
      if (accent && options.showTie) {
        drawLimb(ctx, 0, neckY + 12, -16 + Math.sin(t * 6) * 8, neckY + 34, 7, accent, null);
      }
    } else if (isRobot) {
      ctx.fillStyle = palette.clothes;
      ctx.strokeStyle = palette.outline;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(-24, neckY + 4, 48, torsoLen - 4, 12);
      ctx.fill();
      ctx.stroke();
      // Chest core panel
      ctx.fillStyle = '#1f2937';
      ctx.beginPath();
      ctx.roundRect(-14, neckY + 18, 28, 22, 6);
      ctx.fill();
      ctx.fillStyle = '#5de0e6';
      ctx.beginPath();
      ctx.arc(0, neckY + 29, 5.5, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Styled shirt / dress / coat / armor torso
      const isDress = outfitStyle === 'dress' || outfitStyle === 'robe' || (isWoman && outfitStyle === 'casual' && options.kind === 'human_woman');
      ctx.fillStyle = palette.clothes;
      ctx.strokeStyle = palette.outline;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(-shoulderW, shoulderY - 6);
      ctx.quadraticCurveTo(0, neckY - 2, shoulderW, shoulderY - 6);
      if (isDress) {
        ctx.lineTo(hipW * 1.45, 22);
        ctx.quadraticCurveTo(0, 30, -hipW * 1.45, 22);
      } else {
        ctx.lineTo(hipW, 6);
        ctx.quadraticCurveTo(0, 11, -hipW, 6);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Subtle vertical highlight fold
      ctx.fillStyle = 'rgba(255,255,255,0.12)';
      ctx.beginPath();
      ctx.moveTo(shoulderW * 0.25, shoulderY - 2);
      ctx.lineTo(shoulderW * 0.72, shoulderY);
      ctx.lineTo(hipW * 0.65, 6);
      ctx.lineTo(hipW * 0.15, 4);
      ctx.closePath();
      ctx.fill();

      // Outfit details
      if (outfitStyle === 'coat' || outfitStyle === 'uniform' || outfitStyle === 'suit') {
        ctx.strokeStyle = 'rgba(255,255,255,0.45)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-6, neckY + 4); ctx.lineTo(0, neckY + 26); ctx.lineTo(6, neckY + 4);
        ctx.stroke();
        ctx.fillStyle = palette.accent;
        ctx.beginPath();
        ctx.moveTo(0, neckY + 12); ctx.lineTo(-4, neckY + 42); ctx.lineTo(0, neckY + 48); ctx.lineTo(4, neckY + 42);
        ctx.closePath();
        ctx.fill();
      } else if (outfitStyle === 'hoodie') {
        ctx.fillStyle = shadeHex(palette.clothes, -24);
        ctx.beginPath();
        ctx.arc(0, neckY + 8, 17, 0, Math.PI);
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.75)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-6, neckY + 12); ctx.lineTo(-7, neckY + 32);
        ctx.moveTo(6, neckY + 12); ctx.lineTo(7, neckY + 32);
        ctx.stroke();
      }
      // Neck
      drawSegment(ctx, 0, neckY + 4, 0, neckY - 12, 11.5, 11, palette.skin, palette.outline, 1.2);
    }

    // Head
    ctx.save();
    ctx.translate(0, isPureStickman ? neckY - headR + 4 : neckY - headR - 6);
    ctx.rotate(p.headNod + p.headTilt);

    if (isRobot) {
      // Antenna
      drawLimb(ctx, 0, -headR * 0.9, 0, -headR * 1.48, 3.5, '#64748b');
      ctx.fillStyle = '#f06438';
      ctx.beginPath();
      ctx.arc(0, -headR * 1.54, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = palette.skin;
      ctx.strokeStyle = palette.outline;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(-headR * 0.95, -headR * 0.92, headR * 1.9, headR * 1.72, 14);
      ctx.fill();
      ctx.stroke();
      drawFace(ctx, headR, p, { kind, isPureStickman: false, skin: palette.skin });
    } else if (isPureStickman) {
      // Crisp sculpted stickman head with inner subtle shade
      ctx.fillStyle = darkMode ? '#181a20' : '#ffffff';
      ctx.strokeStyle = palette.clothes;
      ctx.lineWidth = 6.2;
      ctx.beginPath();
      ctx.arc(0, 0, headR, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      drawFace(ctx, headR, p, {
        kind, isPureStickman: true, darkStickman: darkMode,
        faceInk: darkMode ? '#f4f3ef' : '#181a1f',
        browColor: darkMode ? '#f4f3ef' : '#181a1f'
      });
      if (podcast || accessory === 'headset' || accessory === 'cap' || accessory === 'crown') {
        drawHairAndAccessory(ctx, headR, { ...options, isPureStickman: true, hair: palette.hair, clothes: palette.clothes, skin: palette.skin, podcast });
      }
    } else {
      // Stylized human head with subtle ear + shading
      ctx.fillStyle = shadeHex(palette.skin, -14);
      ctx.beginPath();
      ctx.arc(-headR * 0.92, 2, headR * 0.24, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = palette.skin;
      ctx.strokeStyle = palette.outline;
      ctx.lineWidth = 1.9;
      ctx.beginPath();
      ctx.ellipse(0, 0, headR * 0.96, headR * 1.03, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      drawFace(ctx, headR, p, { kind, isPureStickman: false, skin: palette.skin, faceInk: '#1b1d22', browColor: palette.hair });
      drawHairAndAccessory(ctx, headR, {
        hair: palette.hair,
        hairStyle: resolvedHairStyle,
        accessory,
        clothes: palette.clothes,
        skin: palette.skin,
        podcast,
        isPureStickman: false
      });
    }
    ctx.restore();

    // Front arm (right)
    const rArm = getLimbEnd(shoulderW * 0.85, shoulderY, p.rSh, upperArmLen, -p.rEl, foreArmLen);
    if (p.smearR) {
      // Delicate hand-drawn motion smear arc for waving
      ctx.save();
      ctx.strokeStyle = darkMode ? 'rgba(240,100,56,0.45)' : 'rgba(240,100,56,0.38)';
      ctx.lineWidth = 3.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(rArm.mx, rArm.my, foreArmLen * 0.92, -Math.PI * 0.72, -Math.PI * 0.28);
      ctx.stroke();
      ctx.restore();
    }

    if (isPureStickman) {
      drawLimb(ctx, 0, shoulderY, rArm.mx, rArm.my, limbW * 0.96, palette.clothes, null);
      drawLimb(ctx, rArm.mx, rArm.my, rArm.ex, rArm.ey, limbW * 0.86, palette.clothes, null);
      drawHand(ctx, rArm.ex, rArm.ey, -(p.rSh - p.rEl), 7.8, palette.skin, null, p.handR);
    } else {
      drawSegment(ctx, shoulderW * 0.85, shoulderY, rArm.mx, rArm.my, 15, 12.5, palette.clothes, palette.outline, 1.4);
      drawSegment(ctx, rArm.mx, rArm.my, rArm.ex, rArm.ey, 12, 9.8, palette.skin, palette.outline, 1.3);
      drawHand(ctx, rArm.ex, rArm.ey, -(p.rSh - p.rEl), 8.5, palette.skin, palette.outline, p.handR);
    }

    // Crisp vector hand prop (replaces crude floating emojis!)
    if (prop && prop !== 'none') {
      drawVectorProp(ctx, prop, rArm.ex + 8, rArm.ey - 2, 1, t, darkMode);
    }

    ctx.restore(); // end torso
    ctx.restore(); // end character
  }

  function drawVectorProp(ctx, prop, x, y, s, t, darkMode) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    if (prop === 'phone') {
      ctx.fillStyle = '#1d222c';
      ctx.strokeStyle = '#9aa3b2';
      ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.roundRect(-8, -14, 16, 28, 3.5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#5de0e6';
      ctx.fillRect(-5.5, -10, 11, 19);
    } else if (prop === 'book') {
      ctx.fillStyle = '#c44b52';
      ctx.strokeStyle = '#222';
      ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.roundRect(-14, -18, 28, 34, 3); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#f4f0e6';
      ctx.fillRect(-10, -14, 20, 26);
      ctx.fillStyle = '#c44b52';
      ctx.fillRect(-7, -9, 14, 3);
      ctx.fillRect(-7, -3, 10, 2);
    } else if (prop === 'laptop') {
      ctx.fillStyle = '#2a303c';
      ctx.strokeStyle = '#9aa3b2';
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.roundRect(-18, -22, 36, 24, 3); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#6ec1e4';
      ctx.fillRect(-15, -19, 30, 18);
      ctx.fillStyle = '#9aa3b2';
      ctx.beginPath(); ctx.roundRect(-22, 2, 44, 5, 2.5); ctx.fill();
    } else if (prop === 'cup') {
      ctx.fillStyle = '#f5f2eb';
      ctx.strokeStyle = '#252932';
      ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.roundRect(-8, -10, 16, 19, 3); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(9, -1, 5, -Math.PI / 2, Math.PI / 2); ctx.stroke();
      ctx.strokeStyle = 'rgba(200,200,200,0.6)';
      ctx.beginPath();
      ctx.moveTo(-2, -14 - Math.sin(t * 4) * 2);
      ctx.quadraticCurveTo(2, -22, -2, -27);
      ctx.stroke();
    } else if (prop === 'microphone') {
      ctx.fillStyle = '#252932';
      ctx.fillRect(-3.5, -4, 7, 22);
      ctx.fillStyle = '#717987';
      ctx.beginPath(); ctx.arc(0, -10, 8, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#1f232b';
      ctx.lineWidth = 1.2;
      ctx.stroke();
    } else if (prop === 'money') {
      ctx.fillStyle = '#2f9e5b';
      ctx.strokeStyle = '#154d2b';
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.roundRect(-16, -9, 32, 18, 3); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#b9f6ca';
      ctx.beginPath(); ctx.arc(0, 0, 5, 0, Math.PI * 2); ctx.fill();
    } else if (prop === 'question_mark' || prop === 'exclamation') {
      ctx.translate(16, -68 + Math.sin(t * 4) * 5);
      ctx.fillStyle = '#f06438';
      ctx.beginPath(); ctx.arc(0, 0, 16, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.font = '800 22px "DM Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(prop === 'question_mark' ? '?' : '!', 0, 1);
    } else {
      // Clean rounded sticker badge fallback for remaining props
      const entry = window.PROPS && window.PROPS[prop];
      if (entry && entry.e) {
        ctx.fillStyle = darkMode ? 'rgba(24,25,29,0.85)' : 'rgba(255,255,255,0.92)';
        ctx.beginPath(); ctx.arc(0, -4, 18, 0, Math.PI * 2); ctx.fill();
        ctx.font = '20px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(entry.e, 0, -2);
      }
    }
    ctx.restore();
  }

  function detectTrafficMode(background, opts) {
    if (String(background || '').split('-')[0] !== 'street') return 'none';
    const explicit = opts && opts.traffic;
    if (explicit === 'none' || explicit === false || explicit === 'off') return 'none';
    if (explicit === 'heavy' || explicit === 'lagos' || explicit === 'jam') return 'heavy';
    if (explicit === 'light' || explicit === 'flow') return 'light';
    const text = String((opts && opts.caption) || '').toLowerCase();
    if (/(traffic|jam|lagos|danfo|honk|parking|rush hour|gridlock|mainland|bumper|go-slow|go slow)/.test(text)) return 'heavy';
    return 'light';
  }

  function drawTrafficVehicle(ctx, v, x, groundY, unit, dir, t, speedRatio, brakeOn, isHeavy, isFar) {
    const type = v.type;
    const s = unit * v.scale;
    const ink = isFar ? 'rgba(26,30,38,0.68)' : '#1a1d24';
    const wheelR = (type === 'danfo_bus' || type === 'bus' ? 14 : type === 'truck' ? 15 : type === 'keke' ? 10 : type === 'okada' ? 12 : 12.5) * s;
    const engineVib = Math.sin(t * (isHeavy ? 18 : 24) + v.seed * 7) * (brakeOn > 0.4 ? 0.55 : 1.15) * s;
    const spin = t * speedRatio * 5.2 * dir;

    ctx.save();
    ctx.translate(x, groundY);
    if (dir < 0) ctx.scale(-1, 1);
    if (isFar) ctx.globalAlpha = 0.86;

    // Grounded contact shadow
    const shW = (type === 'bus' ? 116 : type === 'danfo_bus' ? 76 : type === 'truck' ? 92 : type === 'keke' ? 40 : type === 'okada' ? 30 : 62) * s;
    ctx.fillStyle = isFar ? 'rgba(15,18,24,0.22)' : 'rgba(12,14,20,0.34)';
    ctx.beginPath();
    ctx.ellipse(0, 2 * s, shW, 6.5 * s, 0, 0, Math.PI * 2);
    ctx.fill();

    // Subtle exhaust puff behind idling/slow engines in traffic
    if (!isFar && (isHeavy || type === 'danfo_bus' || type === 'truck' || type === 'bus')) {
      const puffBaseX = -shW * 0.96;
      for (let p = 0; p < 2; p++) {
        const phase = (t * 1.45 + v.seed * 0.37 + p * 0.5) % 1;
        const px = puffBaseX - phase * 26 * s;
        const py = -12 * s - phase * 18 * s;
        const pr = (4 + phase * 8) * s;
        ctx.fillStyle = 'rgba(220,224,230,' + ((1 - phase) * 0.28).toFixed(2) + ')';
        ctx.beginPath();
        ctx.arc(px, py, pr, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.translate(0, engineVib);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const glass = isFar ? '#6b8599' : '#96bfd4';
    const body = v.color;

    if (type === 'okada') {
      drawWheel(ctx, -22 * s, -wheelR, wheelR, spin);
      drawWheel(ctx, 22 * s, -wheelR, wheelR, spin);
      ctx.strokeStyle = body;
      ctx.lineWidth = Math.max(2, 4.5 * s);
      ctx.beginPath();
      ctx.moveTo(-22 * s, -wheelR);
      ctx.lineTo(-4 * s, -28 * s);
      ctx.lineTo(14 * s, -28 * s);
      ctx.lineTo(22 * s, -wheelR);
      ctx.stroke();
      // Handlebars
      ctx.strokeStyle = '#252932';
      ctx.lineWidth = Math.max(1.5, 3 * s);
      ctx.beginPath(); ctx.moveTo(14 * s, -28 * s); ctx.lineTo(10 * s, -39 * s); ctx.stroke();
      // Rider silhouette
      ctx.strokeStyle = ink;
      ctx.lineWidth = Math.max(2, 4.5 * s);
      ctx.beginPath(); ctx.moveTo(-8 * s, -28 * s); ctx.lineTo(-2 * s, -48 * s); ctx.lineTo(11 * s, -37 * s); ctx.stroke();
      ctx.fillStyle = '#2a303b';
      ctx.beginPath(); ctx.arc(0, -56 * s, 8.5 * s, 0, Math.PI * 2); ctx.fill();
      // Headlight dot
      ctx.fillStyle = '#fff5be';
      ctx.beginPath(); ctx.arc(21 * s, -26 * s, 3.2 * s, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      return;
    }

    if (type === 'keke') {
      // Classic yellow Lagos keke tricycle
      const w = 72 * s, h = 50 * s;
      // Lower body
      ctx.fillStyle = '#f2be2e';
      ctx.strokeStyle = ink;
      ctx.lineWidth = Math.max(1.5, 2.2 * s);
      ctx.beginPath();
      ctx.roundRect(-w / 2, -h * 0.56 - wheelR * 0.7, w, h * 0.56, [10 * s, 14 * s, 5 * s, 5 * s]);
      ctx.fill(); ctx.stroke();
      // Canopy roof
      ctx.fillStyle = '#1f232c';
      ctx.beginPath();
      ctx.moveTo(-w * 0.44, -h * 0.62 - wheelR * 0.65);
      ctx.quadraticCurveTo(-w * 0.36, -h * 1.18 - wheelR * 0.5, 0, -h * 1.18 - wheelR * 0.5);
      ctx.quadraticCurveTo(w * 0.36, -h * 1.18 - wheelR * 0.5, w * 0.34, -h * 0.65 - wheelR * 0.6);
      ctx.lineTo(-w * 0.44, -h * 0.62 - wheelR * 0.65);
      ctx.closePath();
      ctx.fill();
      // Black/yellow stripe
      ctx.fillStyle = '#1f232c';
      ctx.fillRect(-w * 0.46, -h * 0.32 - wheelR * 0.7, w * 0.92, 4 * s);
      // Windshield strut
      ctx.strokeStyle = '#313744';
      ctx.lineWidth = Math.max(1.5, 2.4 * s);
      ctx.beginPath(); ctx.moveTo(w * 0.25, -h * 0.54 - wheelR * 0.7); ctx.lineTo(w * 0.19, -h * 1.05 - wheelR * 0.5); ctx.stroke();
      // Tiny passenger silhouette
      ctx.fillStyle = 'rgba(20,24,32,0.7)';
      ctx.beginPath(); ctx.arc(-6 * s, -h * 0.8 - wheelR * 0.5, 6 * s, 0, Math.PI * 2); ctx.fill();
      drawWheel(ctx, -w * 0.32, -wheelR, wheelR, spin);
      drawWheel(ctx, w * 0.32, -wheelR, wheelR, spin);
      ctx.fillStyle = brakeOn > 0.35 ? '#ff3428' : '#7a1f1c';
      ctx.fillRect(-w / 2 - 1 * s, -h * 0.4 - wheelR * 0.7, 3.5 * s, 8 * s);
      ctx.restore();
      return;
    }

    if (type === 'danfo_bus' || type === 'bus') {
      const isDanfo = type === 'danfo_bus';
      const w = (isDanfo ? 138 : 206) * s;
      const h = (isDanfo ? 66 : 74) * s;
      const bodyBot = -wheelR * 0.85;
      // Main shell
      ctx.fillStyle = isDanfo ? '#f4b928' : body;
      ctx.strokeStyle = ink;
      ctx.lineWidth = Math.max(1.5, 2.4 * s);
      ctx.beginPath();
      ctx.roundRect(-w / 2, bodyBot - h, w, h, [12 * s, 16 * s, 6 * s, 6 * s]);
      ctx.fill(); ctx.stroke();
      // Windows row
      const winCount = isDanfo ? 4 : 6;
      const pad = 10 * s;
      const gap = 5 * s;
      const ww = (w - pad * 2 - gap * (winCount - 1)) / winCount;
      for (let i = 0; i < winCount; i++) {
        const wx = -w / 2 + pad + i * (ww + gap);
        ctx.fillStyle = glass;
        ctx.beginPath();
        ctx.roundRect(wx, bodyBot - h + 9 * s, ww, h * 0.36, 3.5 * s);
        ctx.fill();
        // Passenger head silhouette inside
        if ((i + Math.round(v.seed * 3)) % 2 === 0) {
          ctx.fillStyle = 'rgba(22,28,38,0.42)';
          ctx.beginPath();
          ctx.arc(wx + ww * 0.48, bodyBot - h + 9 * s + h * 0.25, Math.min(ww * 0.24, 5.5 * s), 0, Math.PI * 2);
          ctx.fill();
        }
      }
      // Classic Lagos Danfo black stripes
      if (isDanfo) {
        ctx.fillStyle = '#181a20';
        ctx.fillRect(-w / 2 + 1.5 * s, bodyBot - h * 0.43, w - 3 * s, 5.5 * s);
        ctx.fillRect(-w / 2 + 1.5 * s, bodyBot - h * 0.31, w - 3 * s, 3.5 * s);
      } else {
        ctx.fillStyle = 'rgba(255,255,255,0.4)';
        ctx.fillRect(-w / 2 + 2 * s, bodyBot - h * 0.4, w - 4 * s, 4 * s);
      }
      // Bumpers
      ctx.fillStyle = '#252932';
      ctx.beginPath(); ctx.roundRect(w / 2 - 4 * s, bodyBot - 11 * s, 7 * s, 8 * s, 2 * s); ctx.fill();
      ctx.beginPath(); ctx.roundRect(-w / 2 - 3 * s, bodyBot - 11 * s, 7 * s, 8 * s, 2 * s); ctx.fill();
      // Honk wave animation on lead danfo during jam
      if (isDanfo && isHeavy && !isFar && Math.sin(t * 2.2 + v.seed * 5) > 0.78) {
        ctx.strokeStyle = '#f06438';
        ctx.lineWidth = Math.max(1.5, 2.2 * s);
        for (let r = 0; r < 2; r++) {
          ctx.beginPath();
          ctx.arc(w / 2 + 8 * s, bodyBot - h * 0.42, (10 + r * 9) * s, -0.55, 0.55);
          ctx.stroke();
        }
      }
      // Headlight & glowing brake lights
      ctx.fillStyle = '#fff5bd';
      ctx.fillRect(w / 2 - 2 * s, bodyBot - 22 * s, 4 * s, 8 * s);
      drawBrakeLight(ctx, -w / 2 - 1 * s, bodyBot - 22 * s, 4 * s, 10 * s, brakeOn, isFar);
      // Wheels
      drawWheel(ctx, -w * 0.31, -wheelR, wheelR, spin);
      drawWheel(ctx, w * 0.3, -wheelR, wheelR, spin);
      ctx.restore();
      return;
    }

    if (type === 'truck') {
      const boxW = 114 * s, boxH = 66 * s, cabW = 46 * s, cabH = 50 * s;
      const bodyBot = -wheelR * 0.85;
      // Cargo container
      ctx.fillStyle = shadeHex(body, 6);
      ctx.strokeStyle = ink;
      ctx.lineWidth = Math.max(1.5, 2.3 * s);
      ctx.beginPath();
      ctx.roundRect(-82 * s, bodyBot - boxH, boxW, boxH, 5 * s);
      ctx.fill(); ctx.stroke();
      ctx.strokeStyle = 'rgba(0,0,0,0.14)';
      ctx.lineWidth = Math.max(1, 1.5 * s);
      for (let rx = -64; rx <= 14; rx += 16) {
        ctx.beginPath(); ctx.moveTo(rx * s, bodyBot - boxH + 4 * s); ctx.lineTo(rx * s, bodyBot - 4 * s); ctx.stroke();
      }
      // Cab
      ctx.fillStyle = '#f06438';
      ctx.strokeStyle = ink;
      ctx.lineWidth = Math.max(1.5, 2.3 * s);
      ctx.beginPath();
      ctx.roundRect(35 * s, bodyBot - cabH, cabW, cabH, [4 * s, 14 * s, 5 * s, 4 * s]);
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = glass;
      ctx.beginPath(); ctx.roundRect(54 * s, bodyBot - cabH + 8 * s, 21 * s, 20 * s, 3 * s); ctx.fill();
      ctx.fillStyle = '#fff5bd';
      ctx.fillRect(78 * s, bodyBot - 19 * s, 4 * s, 7 * s);
      drawBrakeLight(ctx, -84 * s, bodyBot - 20 * s, 4 * s, 10 * s, brakeOn, isFar);
      drawWheel(ctx, -56 * s, -wheelR, wheelR, spin);
      drawWheel(ctx, -20 * s, -wheelR, wheelR, spin);
      drawWheel(ctx, 58 * s, -wheelR, wheelR, spin);
      ctx.restore();
      return;
    }

    // Standard car or SUV
    const isSuv = type === 'suv';
    const w = (isSuv ? 118 : 112) * s;
    const lowerH = (isSuv ? 28 : 24) * s;
    const bodyBot = -wheelR * 0.8;
    const roofH = (isSuv ? 30 : 23) * s;

    // Lower chassis
    ctx.fillStyle = body;
    ctx.strokeStyle = ink;
    ctx.lineWidth = Math.max(1.5, 2.2 * s);
    ctx.beginPath();
    ctx.roundRect(-w / 2, bodyBot - lowerH, w, lowerH, [8 * s, 11 * s, 5 * s, 5 * s]);
    ctx.fill(); ctx.stroke();

    // Upper cabin
    ctx.beginPath();
    if (isSuv) {
      ctx.moveTo(-w * 0.43, bodyBot - lowerH + 1 * s);
      ctx.lineTo(-w * 0.36, bodyBot - lowerH - roofH);
      ctx.lineTo(w * 0.17, bodyBot - lowerH - roofH);
      ctx.lineTo(w * 0.33, bodyBot - lowerH + 1 * s);
    } else {
      ctx.moveTo(-w * 0.33, bodyBot - lowerH + 1 * s);
      ctx.lineTo(-w * 0.17, bodyBot - lowerH - roofH);
      ctx.lineTo(w * 0.15, bodyBot - lowerH - roofH);
      ctx.lineTo(w * 0.31, bodyBot - lowerH + 1 * s);
    }
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    // Side & windshield windows
    ctx.fillStyle = glass;
    ctx.beginPath();
    if (isSuv) {
      ctx.moveTo(-w * 0.37, bodyBot - lowerH - 2 * s);
      ctx.lineTo(-w * 0.31, bodyBot - lowerH - roofH + 4 * s);
      ctx.lineTo(w * 0.13, bodyBot - lowerH - roofH + 4 * s);
      ctx.lineTo(w * 0.25, bodyBot - lowerH - 2 * s);
    } else {
      ctx.moveTo(-w * 0.27, bodyBot - lowerH - 2 * s);
      ctx.lineTo(-w * 0.13, bodyBot - lowerH - roofH + 4 * s);
      ctx.lineTo(w * 0.12, bodyBot - lowerH - roofH + 4 * s);
      ctx.lineTo(w * 0.24, bodyBot - lowerH - 2 * s);
    }
    ctx.closePath();
    ctx.fill();
    // Window pillar
    ctx.strokeStyle = shadeHex(body, -30);
    ctx.lineWidth = Math.max(1.2, 2.2 * s);
    ctx.beginPath();
    ctx.moveTo(-w * 0.03, bodyBot - lowerH - 2 * s);
    ctx.lineTo(-w * 0.04, bodyBot - lowerH - roofH + 3 * s);
    ctx.stroke();

    // Subtle body shine highlight
    ctx.fillStyle = 'rgba(255,255,255,0.22)';
    ctx.fillRect(-w * 0.4, bodyBot - lowerH + 4 * s, w * 0.78, 3 * s);

    // Headlight & warm beam
    ctx.fillStyle = '#fff6be';
    ctx.fillRect(w / 2 - 3 * s, bodyBot - lowerH + 7 * s, 5 * s, 6 * s);
    if (!isFar) {
      const beam = ctx.createLinearGradient(w / 2, bodyBot - 14 * s, w / 2 + 46 * s, bodyBot - 14 * s);
      beam.addColorStop(0, 'rgba(255,244,180,0.32)');
      beam.addColorStop(1, 'rgba(255,244,180,0)');
      ctx.fillStyle = beam;
      ctx.beginPath();
      ctx.moveTo(w / 2, bodyBot - 18 * s);
      ctx.lineTo(w / 2 + 46 * s, bodyBot - 26 * s);
      ctx.lineTo(w / 2 + 46 * s, bodyBot - 2 * s);
      ctx.lineTo(w / 2, bodyBot - 10 * s);
      ctx.closePath();
      ctx.fill();
    }

    // Red brake light (glows brightly in stop-and-go jam)
    drawBrakeLight(ctx, -w / 2 - 1 * s, bodyBot - lowerH + 7 * s, 4.5 * s, 7 * s, brakeOn, isFar);

    drawWheel(ctx, -w * 0.31, -wheelR, wheelR, spin);
    drawWheel(ctx, w * 0.3, -wheelR, wheelR, spin);
    ctx.restore();
  }

  function drawBrakeLight(ctx, x, y, w, h, brakeOn, isFar) {
    if (brakeOn > 0.35 && !isFar) {
      const glow = ctx.createRadialGradient(x, y + h / 2, 1, x, y + h / 2, w * 4.5);
      glow.addColorStop(0, 'rgba(255,58,44,' + (brakeOn * 0.72).toFixed(2) + ')');
      glow.addColorStop(1, 'rgba(255,58,44,0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(x, y + h / 2, w * 4.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = brakeOn > 0.35 ? '#ff3a2c' : '#7b221e';
    ctx.fillRect(x, y, w, h);
  }

  function drawTrafficStream(ctx, W, H, roadTop, roadBot, t, mode = 'light') {
    if (mode === 'none') return;
    const isHeavy = mode === 'heavy';
    const unit = Math.min(W, H) / 720;

    // Two opposing queues of vehicles following each other bumper-to-bumper
    const farLane = [
      { type: 'danfo_bus', color: '#f4b928', scale: 0.62, seed: 1 },
      { type: 'car', color: '#3b6ea5', scale: 0.6, seed: 2 },
      { type: 'suv', color: '#d9d8d2', scale: 0.6, seed: 3 },
      { type: 'keke', color: '#f2be2e', scale: 0.62, seed: 4 },
      { type: 'car', color: '#c44b4f', scale: 0.6, seed: 5 },
      { type: 'bus', color: '#2f6d80', scale: 0.56, seed: 6 },
      { type: 'car', color: '#4f7a5c', scale: 0.6, seed: 7 },
      { type: 'danfo_bus', color: '#f4b928', scale: 0.62, seed: 8 }
    ];

    const nearLane = [
      { type: 'danfo_bus', color: '#f4b928', scale: 0.86, seed: 11 },
      { type: 'car', color: '#f06438', scale: 0.84, seed: 12 },
      { type: 'keke', color: '#f2be2e', scale: 0.86, seed: 13 },
      { type: 'suv', color: '#2b394a', scale: 0.84, seed: 14 },
      { type: 'danfo_bus', color: '#f4b928', scale: 0.86, seed: 15 },
      { type: 'car', color: '#e6e4de', scale: 0.84, seed: 16 },
      { type: 'okada', color: '#c44b4f', scale: 0.82, seed: 17 },
      { type: 'truck', color: '#4a7c59', scale: 0.82, seed: 18 },
      { type: 'car', color: '#3a7ca5', scale: 0.84, seed: 19 }
    ];

    // Stop-and-go wave: heavy mode creeps slowly, brakes, lights up taillights, inches forward
    const integrateLaneOffset = (time, baseSpeed, amp, freq, phase) => {
      // Exact integral of (baseSpeed + amp * sin(freq*u + phase))
      return baseSpeed * time - (amp / freq) * (Math.cos(freq * time + phase) - Math.cos(phase));
    };

    const farBase = isHeavy ? 34 : 112;
    const farAmp = isHeavy ? 28 : 14;
    const farFreq = isHeavy ? 1.55 : 0.7;
    const farSpeedNow = Math.max(0, farBase + farAmp * Math.sin(farFreq * t + 0.4));
    const farBrake = isHeavy ? Math.max(0, 1 - farSpeedNow / 30) : 0;
    const farDist = integrateLaneOffset(t, farBase, farAmp, farFreq, 0.4) * unit;

    const nearBase = isHeavy ? 24 : 84;
    const nearAmp = isHeavy ? 22 : 12;
    const nearFreq = isHeavy ? 1.25 : 0.65;
    const nearSpeedNow = Math.max(0, nearBase + nearAmp * Math.sin(nearFreq * t + 1.9));
    const nearBrake = isHeavy ? Math.max(0, 1 - nearSpeedNow / 24) : 0;
    const nearDist = integrateLaneOffset(t, nearBase, nearAmp, nearFreq, 1.9) * unit;

    // Exact visual half-width helper so mixed vehicles follow bumper-to-bumper with zero overlap
    const halfWidth = (v) => {
      const w = v.type === 'bus' ? 206 : v.type === 'truck' ? 164 : v.type === 'danfo_bus' ? 138 : v.type === 'suv' ? 118 : v.type === 'car' ? 112 : v.type === 'keke' ? 72 : 52;
      return (w * v.scale * unit) / 2;
    };

    const layoutLane = (baseLane, bumperGap, minTotal) => {
      const items = [];
      let cursor = 0;
      let cycle = 0;
      while (cursor < minTotal || items.length < baseLane.length) {
        const src = baseLane[items.length % baseLane.length];
        const v = { ...src, seed: src.seed + cycle * 1.37 };
        const hw = halfWidth(v);
        items.push({ v, pos: cursor + hw });
        cursor += hw * 2 + bumperGap;
        if (items.length % baseLane.length === 0) cycle++;
      }
      return { items, total: cursor };
    };

    const minSpan = W + 380 * unit;
    const farGap = (isHeavy ? 18 : 82) * unit;
    const nearGap = (isHeavy ? 22 : 112) * unit;
    const farLayout = layoutLane(farLane, farGap, minSpan);
    const nearLayout = layoutLane(nearLane, nearGap, minSpan);
    const farY = roadTop + (roadBot - roadTop) * 0.44;
    const nearY = roadTop + (roadBot - roadTop) * 0.9;

    // Back lane (moving right -> left)
    farLayout.items.forEach(({ v, pos }) => {
      let raw = (pos - farDist) % farLayout.total;
      if (raw < 0) raw += farLayout.total;
      const x = raw - 180 * unit;
      if (x > -240 * unit && x < W + 240 * unit) {
        drawTrafficVehicle(ctx, v, x, farY, unit, -1, t, farSpeedNow / 60, farBrake, isHeavy, true);
      }
    });

    // Near lane (moving left -> right)
    nearLayout.items.forEach(({ v, pos }) => {
      let raw = (pos + nearDist) % nearLayout.total;
      if (raw < 0) raw += nearLayout.total;
      const x = raw - 190 * unit;
      if (x > -260 * unit && x < W + 260 * unit) {
        drawTrafficVehicle(ctx, v, x, nearY, unit, 1, t, nearSpeedNow / 55, nearBrake, isHeavy, false);
      }
    });
  }

  function drawStageBackground(ctx, background, W, H, t = 0, opts = null) {
    const bgKey = String(background || 'white').split('-')[0];
    const isDark = bgKey === 'black' || bgKey === 'night' || bgKey === 'underwater';

    const themes = {
      white:       { skyTop: '#eef1f5', skyBot: '#dfe5ec', far: '#cfd6e0', mid: '#bfc8d5', ground: '#b0bac9', line: 'rgba(25,30,40,0.08)', sun: '#ffd996' },
      black:       { skyTop: '#14151a', skyBot: '#0f1014', far: '#1c1e26', mid: '#232630', ground: '#1a1c22', line: 'rgba(255,255,255,0.06)', sun: null },
      home:        { skyTop: '#f6e7d4', skyBot: '#ecd2b3', far: '#dfb992', mid: '#cfa078', ground: '#a67652', line: 'rgba(60,30,15,0.12)', sun: '#ffdfaa' },
      office:      { skyTop: '#d7e1e8', skyBot: '#edf1f4', far: '#b7c6d1', mid: '#9eb0be', ground: '#7c8b99', line: 'rgba(25,35,45,0.12)', sun: '#fff4d4' },
      school:      { skyTop: '#d7e5ee', skyBot: '#eff0e4', far: '#b8ccda', mid: '#9db5c6', ground: '#8c7e6a', line: 'rgba(25,30,40,0.1)', sun: '#fff2cc' },
      street:      { skyTop: '#9fc5de', skyBot: '#f0d8ba', far: '#8ea4b5', mid: '#6c8091', ground: '#3e424c', line: 'rgba(255,255,255,0.14)', sun: '#ffe09b' },
      nature:      { skyTop: '#a8d0be', skyBot: '#f2e6c8', far: '#7ea88e', mid: '#5d8a70', ground: '#436952', line: 'rgba(20,40,25,0.12)', sun: '#ffe6a7' },
      night:       { skyTop: '#0d1324', skyBot: '#1d2740', far: '#151c30', mid: '#1c243a', ground: '#121726', line: 'rgba(255,255,255,0.08)', sun: '#f5eccb' },
      battlefield: { skyTop: '#b9a38c', skyBot: '#e3d2bc', far: '#9c866d', mid: '#7e6953', ground: '#63513f', line: 'rgba(40,30,20,0.15)', sun: '#f7d8a8' },
      underwater:  { skyTop: '#0b4f6c', skyBot: '#0f738a', far: '#0b5c70', mid: '#094a5c', ground: '#c2a878', line: 'rgba(255,255,255,0.12)', sun: null },
      farm:        { skyTop: '#b5d6dc', skyBot: '#f3e5c3', far: '#94b887', mid: '#6f9c5d', ground: '#8c6d46', line: 'rgba(30,20,10,0.1)', sun: '#ffe099' }
    };

    const th = themes[bgKey] || themes.white;
    const sky = ctx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, th.skyTop);
    sky.addColorStop(0.68, th.skyBot);
    sky.addColorStop(1, th.mid);
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);

    // Sun / moon glow
    if (th.sun) {
      const sx = W * 0.8, sy = H * 0.2, sr = Math.min(W, H) * 0.075;
      const glow = ctx.createRadialGradient(sx, sy, sr * 0.2, sx, sy, sr * 3.5);
      glow.addColorStop(0, th.sun + '88');
      glow.addColorStop(1, th.sun + '00');
      ctx.fillStyle = glow;
      ctx.beginPath(); ctx.arc(sx, sy, sr * 3.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = th.sun;
      ctx.beginPath(); ctx.arc(sx, sy, sr, 0, Math.PI * 2); ctx.fill();
    }

    // Soft drifting clouds on exterior themes
    if (['street', 'nature', 'farm', 'school', 'white'].includes(bgKey)) {
      ctx.fillStyle = bgKey === 'white' ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.62)';
      for (let i = 0; i < 3; i++) {
        const cx = (((i * 0.38 + t * (0.012 + i * 0.004)) % 1.3) - 0.15) * W;
        const cy = H * (0.14 + i * 0.075);
        const cs = Math.min(W, H) * (0.05 + (i % 2) * 0.016);
        ctx.beginPath();
        ctx.arc(cx, cy, cs, 0, Math.PI * 2);
        ctx.arc(cx + cs * 0.85, cy - cs * 0.22, cs * 0.85, 0, Math.PI * 2);
        ctx.arc(cx + cs * 1.65, cy + cs * 0.05, cs * 0.72, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Street stage gets a proper multi-lane road behind a foreground sidewalk curb
    if (bgKey === 'street') {
      const roadTop = H * 0.56;
      const roadBot = H * 0.805;
      const groundY = H * 0.84;

      // Distant city skyline
      const bHeights = [0.22, 0.34, 0.25, 0.42, 0.24, 0.38, 0.28, 0.21, 0.36, 0.26];
      const bw = W / bHeights.length;
      bHeights.forEach((bh, i) => {
        ctx.fillStyle = i % 2 === 0 ? th.far : shadeHex(th.far, -12);
        ctx.fillRect(i * bw - 1, roadTop - H * bh, bw + 3, H * bh + 2);
        // Subtle architectural window grid
        ctx.fillStyle = 'rgba(255,244,214,0.3)';
        for (let wy = 0.04; wy < bh - 0.03; wy += 0.055) {
          ctx.fillRect(i * bw + bw * 0.18, roadTop - H * bh + H * wy, bw * 0.18, H * 0.02);
          ctx.fillRect(i * bw + bw * 0.56, roadTop - H * bh + H * wy, bw * 0.18, H * 0.02);
        }
      });

      // Streetlights along the far road shoulder
      ctx.strokeStyle = '#474f5c';
      ctx.lineWidth = Math.max(2, W * 0.004);
      for (const px of [0.14, 0.5, 0.86]) {
        const lx = W * px;
        ctx.beginPath();
        ctx.moveTo(lx, roadTop + 2);
        ctx.lineTo(lx, roadTop - H * 0.18);
        ctx.lineTo(lx + W * 0.035, roadTop - H * 0.195);
        ctx.stroke();
        ctx.fillStyle = '#fff3c4';
        ctx.beginPath();
        ctx.ellipse(lx + W * 0.036, roadTop - H * 0.193, 5, 2.5, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // Guardrail strip behind far lane
      ctx.fillStyle = '#606875';
      ctx.fillRect(0, roadTop - 6, W, 6);

      // Multi-lane asphalt road surface
      const roadGrad = ctx.createLinearGradient(0, roadTop, 0, roadBot);
      roadGrad.addColorStop(0, '#363b45');
      roadGrad.addColorStop(1, '#2b2f38');
      ctx.fillStyle = roadGrad;
      ctx.fillRect(0, roadTop, W, roadBot - roadTop);

      // Dashed yellow/white lane divider
      const trafficMode = detectTrafficMode(background, opts);
      const dashW = W * 0.07, gap = W * 0.055, step = dashW + gap;
      const offset = (t * (trafficMode === 'heavy' ? 18 : 72)) % step;
      ctx.fillStyle = 'rgba(244, 198, 72, 0.72)';
      const divY = roadTop + (roadBot - roadTop) * 0.5;
      for (let x = -step; x < W + step; x += step) {
        ctx.fillRect(x - offset, divY, dashW, Math.max(3, H * 0.008));
      }

      // Real multi-lane bumper-to-bumper traffic stream following each other
      drawTrafficStream(ctx, W, H, roadTop, roadBot, t, trafficMode);

      // Raised concrete sidewalk curb & foreground walkway where characters stand cleanly
      ctx.fillStyle = '#9aa0a8';
      ctx.fillRect(0, roadBot, W, H * 0.024);
      ctx.fillStyle = '#737882';
      ctx.fillRect(0, roadBot + H * 0.024, W, H - roadBot);
      // Sidewalk seam lines
      ctx.strokeStyle = 'rgba(30,34,42,0.22)';
      ctx.lineWidth = Math.max(1.2, H * 0.0025);
      for (let sx = 0; sx < W; sx += W * 0.14) {
        ctx.beginPath();
        ctx.moveTo(sx, roadBot + H * 0.024);
        ctx.lineTo(sx - W * 0.04, H);
        ctx.stroke();
      }
      return { isDark, groundY, roadBot, roadTop };
    }

    // Scene-specific architecture / silhouettes
    const groundY = H * 0.81;
    if (bgKey === 'school') {
      ctx.fillStyle = '#254a3a';
      ctx.strokeStyle = '#6f4e37';
      ctx.lineWidth = Math.max(4, H * 0.012);
      ctx.fillRect(W * 0.14, H * 0.18, W * 0.56, H * 0.38);
      ctx.strokeRect(W * 0.14, H * 0.18, W * 0.56, H * 0.38);
      ctx.fillStyle = 'rgba(255,255,255,0.45)';
      ctx.fillRect(W * 0.19, H * 0.26, W * 0.24, 3);
      ctx.fillRect(W * 0.19, H * 0.33, W * 0.36, 3);
      ctx.fillRect(W * 0.19, H * 0.4, W * 0.18, 3);
    } else if (bgKey === 'office') {
      ctx.fillStyle = 'rgba(255,255,255,0.55)';
      for (const wx of [0.1, 0.42, 0.72]) {
        ctx.fillRect(W * wx, H * 0.14, W * 0.2, H * 0.46);
        ctx.strokeStyle = '#92a4b5';
        ctx.lineWidth = 3;
        ctx.strokeRect(W * wx, H * 0.14, W * 0.2, H * 0.46);
      }
    } else if (bgKey === 'home') {
      ctx.fillStyle = '#fff5dc';
      ctx.strokeStyle = '#8b6343';
      ctx.lineWidth = 5;
      ctx.fillRect(W * 0.1, H * 0.16, W * 0.22, H * 0.34);
      ctx.strokeRect(W * 0.1, H * 0.16, W * 0.22, H * 0.34);
      ctx.fillStyle = '#a44a3f';
      ctx.beginPath(); ctx.roundRect(W * 0.58, groundY - H * 0.16, W * 0.28, H * 0.16, 14); ctx.fill();
    } else if (bgKey === 'night') {
      const bHeights = [0.28, 0.42, 0.33, 0.5, 0.3, 0.45, 0.36, 0.26, 0.44];
      const bw = W / bHeights.length;
      ctx.fillStyle = th.far;
      bHeights.forEach((bh, i) => {
        ctx.fillRect(i * bw - 2, groundY - H * bh, bw + 4, H * bh);
        ctx.fillStyle = 'rgba(255, 224, 140, 0.55)';
        for (let wy = 0.08; wy < bh - 0.06; wy += 0.08) {
          ctx.fillRect(i * bw + bw * 0.22, groundY - H * bh + H * wy, bw * 0.18, H * 0.03);
          ctx.fillRect(i * bw + bw * 0.56, groundY - H * bh + H * wy, bw * 0.18, H * 0.03);
        }
        ctx.fillStyle = th.far;
      });
    } else {
      ctx.fillStyle = th.far;
      ctx.beginPath();
      ctx.moveTo(0, groundY);
      ctx.quadraticCurveTo(W * 0.24, H * 0.5, W * 0.52, groundY - H * 0.04);
      ctx.quadraticCurveTo(W * 0.78, H * 0.52, W, groundY - H * 0.02);
      ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath();
      ctx.fill();

      ctx.fillStyle = th.mid;
      ctx.beginPath();
      ctx.moveTo(0, groundY + H * 0.02);
      ctx.quadraticCurveTo(W * 0.32, H * 0.65, W * 0.66, groundY - H * 0.01);
      ctx.quadraticCurveTo(W * 0.85, H * 0.7, W, groundY + H * 0.03);
      ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath();
      ctx.fill();
    }

    // Ground stage plane
    ctx.fillStyle = th.ground;
    ctx.fillRect(0, groundY, W, H - groundY);

    ctx.strokeStyle = th.line;
    ctx.lineWidth = Math.max(1.5, H * 0.003);
    ctx.beginPath(); ctx.moveTo(0, groundY); ctx.lineTo(W, groundY); ctx.stroke();

    return { isDark, groundY };
  }

  function drawAnimal(ctx, species, cx, groundY, s, t, action) {
    const moving = action === 'walking' || action === 'running' || action === 'walk' || action === 'run';
    const speed = action === 'running' || action === 'run' ? 12 : 6;
    const gait = moving ? Math.sin(t * speed) : Math.sin(t * 2) * 0.08;
    const bob = moving ? Math.abs(Math.sin(t * speed)) * 8 : Math.sin(t * 2) * 2;
    const ink = '#1e2129';

    ctx.save();
    ctx.translate(cx, groundY);
    // Ground shadow
    ctx.fillStyle = 'rgba(15,20,30,0.2)';
    ctx.beginPath();
    ctx.ellipse(0, 2, 74 * Math.abs(s), 10 * Math.abs(s), 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.scale(s, Math.abs(s));
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const coatMap = {
      dog: '#c58f5f', cat: '#e08e5a', horse: '#7b4b2a', cow: '#f2efe9',
      sheep: '#f3f1eb', goat: '#d9c8b4', lion: '#d6993d', elephant: '#8e969e',
      monkey: '#8a5a3c', bird: '#4a90b8', duck: '#f2c14e', rabbit: '#e8e4dc',
      snake: '#4d8b55', fish: '#3b8ea5'
    };
    const coat = coatMap[species] || '#c58f5f';

    if (species === 'snake') {
      ctx.strokeStyle = coat;
      ctx.lineWidth = 18;
      ctx.beginPath();
      ctx.moveTo(-110, -14);
      ctx.bezierCurveTo(-60, -56 + Math.sin(t * 4) * 14, -10, 12, 48, -22 + Math.sin(t * 4 + 1) * 10);
      ctx.bezierCurveTo(78, -42, 96, -34, 110, -34);
      ctx.stroke();
      ctx.fillStyle = coat;
      ctx.beginPath(); ctx.ellipse(112, -36, 18, 13, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(118, -40, 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = ink; ctx.beginPath(); ctx.arc(119, -40, 2.2, 0, Math.PI * 2); ctx.fill();
      // Forked tongue
      if (Math.sin(t * 3) > 0.3) {
        ctx.strokeStyle = '#e04f4f'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(128, -33); ctx.lineTo(146, -31); ctx.lineTo(154, -36); ctx.moveTo(146, -31); ctx.lineTo(154, -26); ctx.stroke();
      }
      ctx.restore();
      return;
    }

    if (species === 'fish') {
      const swim = Math.sin(t * 5) * 10;
      ctx.translate(0, -110 + swim);
      ctx.fillStyle = '#e07a3d';
      ctx.beginPath(); ctx.moveTo(-66, 0); ctx.lineTo(-108, -36 + swim); ctx.lineTo(-108, 36 - swim); ctx.closePath(); ctx.fill();
      ctx.fillStyle = coat; ctx.strokeStyle = ink; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.ellipse(0, 0, 74, 42, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(42, -10, 9, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = ink; ctx.beginPath(); ctx.arc(44, -10, 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      return;
    }

    if (species === 'bird' || species === 'duck') {
      const flap = Math.sin(t * 9) * 28;
      ctx.translate(0, -56 - bob);
      // Legs
      drawLimb(ctx, -10, 24, -12, 54, 5, '#d98a2b', ink);
      drawLimb(ctx, 12, 24, 14, 54, 5, '#d98a2b', ink);
      // Body
      ctx.fillStyle = coat; ctx.strokeStyle = ink; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.ellipse(0, 0, 48, 36, -0.1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // Flapping wing
      ctx.fillStyle = shadeHex(coat, -28);
      ctx.beginPath(); ctx.moveTo(-12, -8); ctx.quadraticCurveTo(-56, -54 + flap, 18, -14); ctx.closePath(); ctx.fill(); ctx.stroke();
      // Head
      ctx.fillStyle = coat;
      ctx.beginPath(); ctx.arc(42, -28, 22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // Beak
      ctx.fillStyle = '#f08c28';
      ctx.beginPath(); ctx.moveTo(60, -30); ctx.lineTo(82, -23); ctx.lineTo(59, -18); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = ink; ctx.beginPath(); ctx.arc(48, -32, 3.6, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      return;
    }

    // Quadruped anatomy
    ctx.translate(0, -bob);
    const bodyW = species === 'elephant' ? 78 : species === 'horse' ? 68 : 56;
    const bodyH = species === 'elephant' ? 46 : species === 'cow' ? 38 : 31;
    const bodyY = species === 'horse' || species === 'elephant' ? -102 : -84;
    const legLen = Math.abs(bodyY) - 10;

    // Back legs
    drawLimb(ctx, -bodyW * 0.62, bodyY + 12, -bodyW * 0.62 - gait * 20, -6, species === 'elephant' ? 20 : 12, shadeHex(coat, -28), ink);
    drawLimb(ctx, bodyW * 0.45, bodyY + 12, bodyW * 0.45 + gait * 20, -6, species === 'elephant' ? 20 : 12, shadeHex(coat, -28), ink);

    // Animated tail
    const tailWag = Math.sin(t * 7) * 14;
    ctx.strokeStyle = species === 'lion' ? '#7a4b1e' : shadeHex(coat, -22);
    ctx.lineWidth = species === 'horse' ? 10 : 7;
    ctx.beginPath();
    ctx.moveTo(-bodyW * 0.92, bodyY - 8);
    ctx.quadraticCurveTo(-bodyW * 1.32, bodyY - 36 + tailWag, -bodyW * 1.45, bodyY - 12 + tailWag);
    ctx.stroke();

    // Torso
    ctx.fillStyle = coat; ctx.strokeStyle = ink; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(0, bodyY, bodyW, bodyH, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    if (species === 'cow') {
      ctx.fillStyle = '#252932';
      ctx.beginPath(); ctx.ellipse(-18, bodyY - 8, 18, 12, 0.3, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(22, bodyY + 4, 14, 10, -0.2, 0, Math.PI * 2); ctx.fill();
    }

    // Front legs
    drawLimb(ctx, -bodyW * 0.44, bodyY + 14, -bodyW * 0.44 + gait * 22, -4, species === 'elephant' ? 20 : 13, coat, ink);
    drawLimb(ctx, bodyW * 0.62, bodyY + 14, bodyW * 0.62 - gait * 22, -4, species === 'elephant' ? 20 : 13, coat, ink);

    // Neck & head
    const hx = bodyW * 0.92, hy = bodyY - (species === 'horse' ? 54 : 32);
    drawLimb(ctx, bodyW * 0.56, bodyY - 12, hx - 8, hy + 10, species === 'elephant' ? 30 : 22, coat, ink);

    if (species === 'lion') {
      ctx.fillStyle = '#8d5318';
      ctx.beginPath(); ctx.arc(hx, hy, 40, 0, Math.PI * 2); ctx.fill();
    }

    ctx.fillStyle = coat; ctx.strokeStyle = ink; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(hx + 6, hy, species === 'elephant' ? 34 : 26, species === 'elephant' ? 30 : 22, 0.1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // Ears / horns / trunk
    if (species === 'goat') {
      ctx.strokeStyle = '#5c4b3c'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(hx - 2, hy - 18); ctx.quadraticCurveTo(hx - 14, hy - 44, hx - 26, hy - 34); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(hx + 8, hy - 18); ctx.quadraticCurveTo(hx + 4, hy - 46, hx - 8, hy - 38); ctx.stroke();
      // Cute goatee
      ctx.fillStyle = '#5c4b3c'; ctx.beginPath(); ctx.moveTo(hx + 22, hy + 16); ctx.lineTo(hx + 28, hy + 34); ctx.lineTo(hx + 14, hy + 20); ctx.closePath(); ctx.fill();
    } else if (species === 'rabbit') {
      ctx.fillStyle = coat; ctx.strokeStyle = ink; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.ellipse(hx - 4, hy - 38, 7, 24, -0.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(hx + 8, hy - 36, 7, 22, 0.15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else if (species === 'elephant') {
      ctx.strokeStyle = coat; ctx.lineWidth = 14;
      ctx.beginPath(); ctx.moveTo(hx + 26, hy + 6); ctx.quadraticCurveTo(hx + 62, hy + 28, hx + 46, hy + 68); ctx.stroke();
      ctx.fillStyle = shadeHex(coat, -18); ctx.beginPath(); ctx.ellipse(hx - 18, hy + 2, 22, 28, -0.1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else if (species === 'dog' || species === 'cow') {
      ctx.fillStyle = shadeHex(coat, -32);
      ctx.beginPath(); ctx.ellipse(hx - 12, hy + 6, 10, 18, 0.25, 0, Math.PI * 2); ctx.fill();
    } else if (species === 'cat' || species === 'horse') {
      ctx.fillStyle = coat; ctx.strokeStyle = ink; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(hx - 10, hy - 14); ctx.lineTo(hx - 2, hy - 36); ctx.lineTo(hx + 10, hy - 16); ctx.closePath(); ctx.fill(); ctx.stroke();
    }

    // Eye & nose
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(hx + 16, hy - 5, 5.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = ink; ctx.beginPath(); ctx.arc(hx + 17.5, hy - 5, 3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = ink; ctx.beginPath(); ctx.arc(hx + 30, hy + 6, 4.5, 0, Math.PI * 2); ctx.fill();

    ctx.restore();
  }

  function drawWheel(ctx, x, y, r, angle) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.fillStyle = '#1b1d24';
    ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#c8cfd9';
    ctx.beginPath(); ctx.arc(0, 0, r * 0.56, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#535c6b';
    ctx.lineWidth = Math.max(2, r * 0.12);
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * -r * 0.48, Math.sin(a) * -r * 0.48);
      ctx.lineTo(Math.cos(a) * r * 0.48, Math.sin(a) * r * 0.48);
      ctx.stroke();
    }
    ctx.fillStyle = '#2c313b';
    ctx.beginPath(); ctx.arc(0, 0, r * 0.18, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function drawVehicle(ctx, type, W, H, t, action) {
    const unit = Math.min(W, H) / 720;
    const cx = W * 0.5 + Math.sin(t * 1.4) * 14 * unit;
    const base = H * 0.81;
    const spin = t * (action === 'running' ? 11 : 6);
    const bounce = Math.sin(t * 16) * 2.5 * unit;
    const ink = '#1a1d24';

    ctx.save();
    ctx.translate(cx, base);

    // Shadow under vehicle
    ctx.fillStyle = 'rgba(15,20,30,0.28)';
    ctx.beginPath(); ctx.ellipse(0, 4 * unit, 210 * unit, 16 * unit, 0, 0, Math.PI * 2); ctx.fill();

    ctx.translate(0, bounce);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    if (type === 'airplane') {
      ctx.translate(0, -190 * unit);
      ctx.fillStyle = '#f2f3f5'; ctx.strokeStyle = ink; ctx.lineWidth = 4 * unit;
      ctx.beginPath(); ctx.roundRect(-210 * unit, -28 * unit, 420 * unit, 56 * unit, 28 * unit); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#f06438';
      ctx.beginPath(); ctx.moveTo(-185 * unit, -22 * unit); ctx.lineTo(-225 * unit, -96 * unit); ctx.lineTo(-150 * unit, -28 * unit); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#c8d1db';
      ctx.beginPath(); ctx.moveTo(-30 * unit, 6 * unit); ctx.lineTo(-90 * unit, 62 * unit); ctx.lineTo(15 * unit, 62 * unit); ctx.lineTo(65 * unit, 6 * unit); ctx.closePath(); ctx.fill(); ctx.stroke();
      for (let i = -3; i <= 4; i++) {
        ctx.fillStyle = '#6ec1e4'; ctx.beginPath(); ctx.arc(i * 34 * unit, -4 * unit, 7 * unit, 0, Math.PI * 2); ctx.fill();
      }
    } else if (type === 'boat') {
      ctx.translate(0, -12 * unit);
      ctx.rotate(Math.sin(t * 2.2) * 0.03);
      ctx.fillStyle = '#c44b52'; ctx.strokeStyle = ink; ctx.lineWidth = 4 * unit;
      ctx.beginPath(); ctx.moveTo(-190 * unit, -35 * unit); ctx.lineTo(190 * unit, -35 * unit); ctx.lineTo(145 * unit, 25 * unit); ctx.lineTo(-145 * unit, 25 * unit); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#f4f0e8';
      ctx.beginPath(); ctx.moveTo(0, -35 * unit); ctx.lineTo(0, -210 * unit); ctx.lineTo(120 * unit, -52 * unit); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (type === 'bicycle' || type === 'okada') {
      drawWheel(ctx, -108 * unit, -44 * unit, 44 * unit, spin);
      drawWheel(ctx, 108 * unit, -44 * unit, 44 * unit, spin);
      ctx.strokeStyle = type === 'okada' ? '#c44b52' : '#f06438';
      ctx.lineWidth = 8 * unit;
      ctx.beginPath();
      ctx.moveTo(-108 * unit, -44 * unit);
      ctx.lineTo(-12 * unit, -108 * unit);
      ctx.lineTo(88 * unit, -110 * unit);
      ctx.lineTo(108 * unit, -44 * unit);
      ctx.moveTo(-12 * unit, -108 * unit);
      ctx.lineTo(2 * unit, -44 * unit);
      ctx.lineTo(-108 * unit, -44 * unit);
      ctx.stroke();
      // Articulated rider
      drawCharacter(ctx, { x: -12 * unit, y: -62 * unit, scale: 0.62 * unit, dir: 1, kind: 'stickman', action: 'sitting', t, showShadow: false });
    } else {
      const bodyColor = type === 'danfo_bus' ? '#f5b82e' : type === 'bus' ? '#3b7ea1' : type === 'keke' ? '#f2c14e' : type === 'truck' ? '#4a7c59' : '#f06438';
      const w = (type === 'bus' || type === 'danfo_bus' ? 460 : type === 'truck' ? 470 : type === 'keke' ? 280 : 380) * unit;
      const h = (type === 'bus' || type === 'danfo_bus' ? 148 : type === 'keke' ? 118 : 94) * unit;
      // Cabin upper body
      ctx.fillStyle = bodyColor; ctx.strokeStyle = ink; ctx.lineWidth = 4 * unit;
      ctx.beginPath(); ctx.roundRect(-w / 2, -h - 32 * unit, w, h, 22 * unit); ctx.fill(); ctx.stroke();
      if (type === 'car') {
        ctx.beginPath();
        ctx.moveTo(-w * 0.3, -h - 30 * unit);
        ctx.lineTo(-w * 0.16, -h - 92 * unit);
        ctx.lineTo(w * 0.22, -h - 92 * unit);
        ctx.lineTo(w * 0.36, -h - 30 * unit);
        ctx.closePath();
        ctx.fill(); ctx.stroke();
        // Windshield + passenger window
        ctx.fillStyle = '#9ecbe0';
        ctx.beginPath();
        ctx.moveTo(-w * 0.24, -h - 34 * unit);
        ctx.lineTo(-w * 0.13, -h - 82 * unit);
        ctx.lineTo(w * 0.19, -h - 82 * unit);
        ctx.lineTo(w * 0.3, -h - 34 * unit);
        ctx.closePath();
        ctx.fill();
      } else {
        // Bus / danfo windows
        const count = type === 'keke' ? 1 : 4;
        const ww = (w * 0.72) / count;
        for (let i = 0; i < count; i++) {
          ctx.fillStyle = '#9ecbe0';
          ctx.beginPath();
          ctx.roundRect(-w * 0.41 + i * (ww + 12 * unit), -h - 10 * unit, ww, h * 0.42, 8 * unit);
          ctx.fill();
        }
        if (type === 'danfo_bus') {
          ctx.fillStyle = '#1b1d24';
          ctx.fillRect(-w / 2 + 2, -h * 0.46, w - 4, 14 * unit);
        }
      }
      // Headlight beam
      const beam = ctx.createLinearGradient(w / 2, -62 * unit, w / 2 + 120 * unit, -62 * unit);
      beam.addColorStop(0, 'rgba(255,244,180,0.45)');
      beam.addColorStop(1, 'rgba(255,244,180,0)');
      ctx.fillStyle = beam;
      ctx.beginPath();
      ctx.moveTo(w / 2, -72 * unit); ctx.lineTo(w / 2 + 125 * unit, -96 * unit);
      ctx.lineTo(w / 2 + 125 * unit, -22 * unit); ctx.lineTo(w / 2, -52 * unit);
      ctx.closePath(); ctx.fill();

      drawWheel(ctx, -w * 0.31, -34 * unit, 34 * unit, spin);
      drawWheel(ctx, w * 0.31, -34 * unit, 34 * unit, spin);
    }
    ctx.restore();
  }

  window.StickGenRenderer = {
    drawCharacter,
    drawStageBackground,
    drawTrafficStream,
    drawAnimal,
    drawVehicle,
    drawVectorProp,
    computeActionPose,
    shadeHex
  };
})();
