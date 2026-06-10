/* ================================================
   Henok Birhanu — PC 3D Drafts &
   Service Render Popups
   ================================================ */

// ======== ABOUT: PC 3D Design Drafts ========
  (function(){
    /* ─── HELPERS ─── */
    function proj(cx,cy,fov,p){
      var d=fov/(fov+p[2]);
      return [cx+p[0]*d, cy+p[1]*d, d];
    }
    function rotY(p,a){
      var c=Math.cos(a),s=Math.sin(a);
      return [p[0]*c-p[2]*s, p[1], p[0]*s+p[2]*c];
    }
    function rotX(p,a){
      var c=Math.cos(a),s=Math.sin(a);
      return [p[0], p[1]*c-p[2]*s, p[1]*s+p[2]*c];
    }

    /* ═══════════════════════════════════════════
       LEFT PC — Wireframe Building / Architecture
       ═══════════════════════════════════════════ */
    var cL=document.getElementById('pcCanvasLeft');
    if(cL){
      var ctxL=cL.getContext('2d');
      var wL,hL;
      function resL(){
        var r=cL.parentElement;
        wL=cL.width=r?r.offsetWidth:200;
        hL=cL.height=r?r.offsetHeight:135;
      }
      resL(); window.addEventListener('resize',resL);

      // Building vertices — a multi-story wireframe structure
      function makeBuilding(){
        var verts=[];
        var edges=[];
        var vi=0;
        // Main tower
        var bw=40,bd=30,floors=4,fh=25;
        for(var f=0;f<=floors;f++){
          var y=-f*fh+50;
          verts.push([-bw,-y,-bd],[bw,-y,-bd],[bw,-y,bd],[-bw,-y,bd]);
          var b=vi;
          edges.push([b,b+1],[b+1,b+2],[b+2,b+3],[b+3,b]);
          if(f>0){edges.push([b,b-4],[b+1,b-3],[b+2,b-2],[b+3,b-1]);}
          vi+=4;
        }
        // Side wing
        var wy=0;
        var wx1=bw,wx2=bw+35,wz1=-bd*0.6,wz2=bd*0.6,wh=fh*2;
        var sb=vi;
        verts.push([wx1,-wy,wz1],[wx2,-wy,wz1],[wx2,-wy,wz2],[wx1,-wy,wz2]);
        verts.push([wx1,-(wy+wh),wz1],[wx2,-(wy+wh),wz1],[wx2,-(wy+wh),wz2],[wx1,-(wy+wh),wz2]);
        for(var i=0;i<4;i++){
          edges.push([sb+i,sb+(i+1)%4]);
          edges.push([sb+4+i,sb+4+(i+1)%4]);
          edges.push([sb+i,sb+4+i]);
        }
        vi+=8;
        // Antenna on top
        var topY=-(floors*fh)+50;
        var ab=vi;
        verts.push([0,topY,0],[0,topY-30,0]);
        edges.push([ab,ab+1]);
        // Cross bars on antenna
        verts.push([-8,topY-22,0],[8,topY-22,0]);
        edges.push([ab+2,ab+3]);
        vi+=4;
        // Roof detail — pyramid
        var rb=vi;
        var ry=topY;
        verts.push([-bw*0.6,ry,-bd*0.6],[bw*0.6,ry,-bd*0.6],[bw*0.6,ry,bd*0.6],[-bw*0.6,ry,bd*0.6]);
        verts.push([0,ry-18,0]);
        for(var i=0;i<4;i++){
          edges.push([rb+i,rb+4]);
          edges.push([rb+i,rb+(i+1)%4]);
        }
        return {v:verts,e:edges};
      }
      var bldg=makeBuilding();

      function drawLeft(t){
        ctxL.clearRect(0,0,wL,hL);
        // Dark blueprint bg
        ctxL.fillStyle='#050d18';
        ctxL.fillRect(0,0,wL,hL);
        // Grid
        ctxL.strokeStyle='rgba(0,160,255,0.07)';
        ctxL.lineWidth=0.5;
        for(var gx=0;gx<wL;gx+=16){ctxL.beginPath();ctxL.moveTo(gx,0);ctxL.lineTo(gx,hL);ctxL.stroke();}
        for(var gy=0;gy<hL;gy+=16){ctxL.beginPath();ctxL.moveTo(0,gy);ctxL.lineTo(wL,gy);ctxL.stroke();}

        var ang=t*0.0004;
        var cx=wL/2, cy=hL/2+15, fov=280;

        // Project all vertices
        var pv=[];
        for(var i=0;i<bldg.v.length;i++){
          var p=rotY(bldg.v[i],ang);
          p=rotX(p,0.25);
          pv.push(proj(cx,cy,fov,p));
        }

        // Draw edges
        for(var i=0;i<bldg.e.length;i++){
          var a=pv[bldg.e[i][0]], b=pv[bldg.e[i][1]];
          ctxL.strokeStyle='rgba(0,180,255,0.55)';
          ctxL.lineWidth=1.2;
          ctxL.beginPath();
          ctxL.moveTo(a[0],a[1]);
          ctxL.lineTo(b[0],b[1]);
          ctxL.stroke();
        }
        // Glow vertices
        for(var i=0;i<pv.length;i++){
          ctxL.fillStyle='rgba(0,200,255,0.7)';
          ctxL.beginPath();
          ctxL.arc(pv[i][0],pv[i][1],1.8*pv[i][2],0,Math.PI*2);
          ctxL.fill();
        }

        // Label
        ctxL.fillStyle='rgba(0,180,255,0.35)';
        ctxL.font='600 7px sans-serif';
        ctxL.textAlign='left';
        ctxL.fillText('ARCH_DRAFT_v3.2',6,hL-6);

        // Dimension lines
        ctxL.strokeStyle='rgba(0,180,255,0.15)';
        ctxL.setLineDash([3,3]);
        ctxL.lineWidth=0.5;
        ctxL.beginPath();ctxL.moveTo(wL*0.1,hL*0.85);ctxL.lineTo(wL*0.9,hL*0.85);ctxL.stroke();
        ctxL.beginPath();ctxL.moveTo(wL*0.88,hL*0.15);ctxL.lineTo(wL*0.88,hL*0.83);ctxL.stroke();
        ctxL.setLineDash([]);

        requestAnimationFrame(drawLeft);
      }
      requestAnimationFrame(drawLeft);
    }

    /* ═══════════════════════════════════════════
       RIGHT PC — 3D Sphere / Globe Blueprint
       ═══════════════════════════════════════════ */
    var cR=document.getElementById('pcCanvasRight');
    if(cR){
      var ctxR=cR.getContext('2d');
      var wR,hR;
      function resR(){
        var r=cR.parentElement;
        wR=cR.width=r?r.offsetWidth:200;
        hR=cR.height=r?r.offsetHeight:135;
      }
      resR(); window.addEventListener('resize',resR);

      function drawRight(t){
        ctxR.clearRect(0,0,wR,hR);
        // Purple-dark bg
        ctxR.fillStyle='#0d0518';
        ctxR.fillRect(0,0,wR,hR);
        // Grid
        ctxR.strokeStyle='rgba(168,85,247,0.06)';
        ctxR.lineWidth=0.5;
        for(var gx=0;gx<wR;gx+=16){ctxR.beginPath();ctxR.moveTo(gx,0);ctxR.lineTo(gx,hR);ctxR.stroke();}
        for(var gy=0;gy<hR;gy+=16){ctxR.beginPath();ctxR.moveTo(0,gy);ctxR.lineTo(wR,gy);ctxR.stroke();}

        var cx=wR/2, cy=hR/2, fov=280, R=42;
        var angY=t*0.0003;
        var angX=0.35;

        // Latitude lines
        var latSteps=8;
        for(var la=0;la<latSteps;la++){
          var phi=(la/latSteps)*Math.PI;
          ctxR.strokeStyle='rgba(168,85,247,0.35)';
          ctxR.lineWidth=0.8;
          ctxR.beginPath();
          var first=true;
          for(var lo=0;lo<=40;lo++){
            var theta=(lo/40)*Math.PI*2;
            var x=R*Math.sin(phi)*Math.cos(theta);
            var y=R*Math.cos(phi);
            var z=R*Math.sin(phi)*Math.sin(theta);
            var p=rotY([x,y,z],angY);
            p=rotX(p,angX);
            var pr2=proj(cx,cy,fov,p);
            if(first){ctxR.moveTo(pr2[0],pr2[1]);first=false;}
            else ctxR.lineTo(pr2[0],pr2[1]);
          }
          ctxR.stroke();
        }

        // Longitude lines
        var lonSteps=12;
        for(var lo=0;lo<lonSteps;lo++){
          var theta=(lo/lonSteps)*Math.PI*2;
          ctxR.strokeStyle='rgba(168,85,247,0.3)';
          ctxR.lineWidth=0.8;
          ctxR.beginPath();
          var first=true;
          for(var la=0;la<=30;la++){
            var phi=(la/30)*Math.PI;
            var x=R*Math.sin(phi)*Math.cos(theta);
            var y=R*Math.cos(phi);
            var z=R*Math.sin(phi)*Math.sin(theta);
            var p=rotY([x,y,z],angY);
            p=rotX(p,angX);
            var pr2=proj(cx,cy,fov,p);
            if(first){ctxR.moveTo(pr2[0],pr2[1]);first=false;}
            else ctxR.lineTo(pr2[0],pr2[1]);
          }
          ctxR.stroke();
        }

        // Highlight ring (equator)
        ctxR.strokeStyle='rgba(200,120,255,0.6)';
        ctxR.lineWidth=1.5;
        ctxR.beginPath();
        var first=true;
        for(var lo=0;lo<=60;lo++){
          var theta=(lo/60)*Math.PI*2;
          var x=R*Math.cos(theta);
          var y=0;
          var z=R*Math.sin(theta);
          var p=rotY([x,y,z],angY);
          p=rotX(p,angX);
          var pr2=proj(cx,cy,fov,p);
          if(first){ctxR.moveTo(pr2[0],pr2[1]);first=false;}
          else ctxR.lineTo(pr2[0],pr2[1]);
        }
        ctxR.stroke();

        // Orbiting satellite dots
        for(var s=0;s<3;s++){
          var sa=angY*2.5+s*Math.PI*2/3;
          var orb=R+12+s*4;
          var sx=orb*Math.cos(sa);
          var sy=orb*Math.sin(sa)*0.3;
          var sz=orb*Math.sin(sa);
          var sp=rotY([sx,sy,sz],angY*0.5);
          sp=rotX(sp,angX);
          var spr=proj(cx,cy,fov,sp);
          ctxR.fillStyle='rgba(200,140,255,0.8)';
          ctxR.beginPath();
          ctxR.arc(spr[0],spr[1],2.5*spr[2],0,Math.PI*2);
          ctxR.fill();
          ctxR.fillStyle='rgba(200,140,255,0.15)';
          ctxR.beginPath();
          ctxR.arc(spr[0],spr[1],6*spr[2],0,Math.PI*2);
          ctxR.fill();
        }

        // Axis cross
        ctxR.strokeStyle='rgba(168,85,247,0.12)';
        ctxR.setLineDash([2,4]);
        ctxR.lineWidth=0.5;
        ctxR.beginPath();ctxR.moveTo(cx-wR*0.45,cy);ctxR.lineTo(cx+wR*0.45,cy);ctxR.stroke();
        ctxR.beginPath();ctxR.moveTo(cx,cy-hR*0.42);ctxR.lineTo(cx,cy+hR*0.42);ctxR.stroke();
        ctxR.setLineDash([]);

        // Label
        ctxR.fillStyle='rgba(168,85,247,0.35)';
        ctxR.font='600 7px sans-serif';
        ctxR.textAlign='right';
        ctxR.fillText('SPHERE_MODEL_v1.7',wR-6,hR-6);

        // Data readout
        ctxR.fillStyle='rgba(168,85,247,0.2)';
        ctxR.font='500 6px monospace';
        ctxR.textAlign='left';
        var deg=((angY*180/Math.PI)%360).toFixed(1);
        ctxR.fillText('ROT: '+deg+'°',6,10);
        ctxR.fillText('VERTS: 480',6,20);
        ctxR.fillText('FACES: 960',6,30);

        requestAnimationFrame(drawRight);
      }
      requestAnimationFrame(drawRight);
    }
  })();
  
  // ========== SERVICE RENDER POPUP ==========
  document.addEventListener("DOMContentLoaded", function() {
    var overlay = document.getElementById('serviceRenderOverlay');
    var canvas = document.getElementById('serviceRenderCanvas');
    var ctx = canvas.getContext('2d');
    var titleEl = document.getElementById('serviceRenderTitle');
    var badgeEl = document.getElementById('serviceRenderBadge');
    var footerEl = document.getElementById('serviceRenderFooter');
    var closeBtn = document.getElementById('serviceRenderClose');
    var animId = null;
    var currentScene = -1;

    // Scene configs
    var scenes = [
      { title: 'Modern Glass Tower', badge: 'ARCHITECTURE', tags: ['Skyscraper','Glass Facade','Urban','Night Render'] },
      { title: 'Fantasy Castle Landscape', badge: 'GAME WORLD', tags: ['Fantasy','Castle','Mountains','Atmospheric'] },
      { title: 'Minimalist Villa', badge: 'RESIDENTIAL', tags: ['Modern','Villa','Landscape','Clean Lines'] },
      { title: 'Futuristic Cityscape', badge: '3D SCENE', tags: ['Sci-Fi','Neon City','Towers','Flying Vehicles'] },
      { title: 'Blockchain Data Center', badge: 'TECH BUILD', tags: ['Geometric','Data Center','Hexagonal','Holographic'] },
      { title: 'Landscape & Pavilion', badge: 'BRAND SPACE', tags: ['Rolling Hills','Pavilion','Sunset','Nature'] }
    ];

    // Attach click handlers to all 6 service cards
    var cards = document.querySelectorAll('.service-card');
    cards.forEach(function(card, i) {
      card.style.cursor = 'pointer';
      card.addEventListener('click', function() { openScene(i); });
    });

    closeBtn.addEventListener('click', closeOverlay);
    overlay.addEventListener('click', function(e) {
      if (e.target === overlay) closeOverlay();
    });

    function closeOverlay() {
      overlay.classList.remove('active');
      if (animId) cancelAnimationFrame(animId);
      animId = null;
    }

    function openScene(idx) {
      currentScene = idx;
      var s = scenes[idx];
      titleEl.textContent = s.title;
      badgeEl.textContent = s.badge;
      footerEl.innerHTML = s.tags.map(function(t) { return '<span class="service-render-tag">' + t + '</span>'; }).join('');
      overlay.classList.add('active');
      resizeCanvas();
      if (animId) cancelAnimationFrame(animId);
      startScene(idx);
    }

    function resizeCanvas() {
      var wrap = canvas.parentElement;
      canvas.width = wrap.clientWidth * 2;
      canvas.height = wrap.clientHeight * 2;
      ctx.setTransform(2, 0, 0, 2, 0, 0);
    }

    function startScene(idx) {
      var W = canvas.width / 2, H = canvas.height / 2;
      var t0 = performance.now();
      function loop() {
        var t = (performance.now() - t0) / 1000;
        ctx.clearRect(0, 0, W, H);
        switch(idx) {
          case 0: drawGlassTower(W, H, t); break;
          case 1: drawCastleLandscape(W, H, t); break;
          case 2: drawModernVilla(W, H, t); break;
          case 3: drawFuturisticCity(W, H, t); break;
          case 4: drawDataCenter(W, H, t); break;
          case 5: drawLandscapePavilion(W, H, t); break;
        }
        animId = requestAnimationFrame(loop);
      }
      loop();
    }

    // Helper: draw a 3D-ish box with perspective
    function drawBox(cx, cy, w, h, d, rotY, colors, t) {
      var cos = Math.cos(rotY), sin = Math.sin(rotY);
      var hw = w/2, hd = d/2;
      // Front face
      var fl = cx - hw * cos, fr = cx + hw * cos;
      var ftop = cy - h, fbot = cy;
      ctx.fillStyle = colors[0];
      ctx.beginPath();
      ctx.moveTo(fl, ftop); ctx.lineTo(fr, ftop);
      ctx.lineTo(fr, fbot); ctx.lineTo(fl, fbot);
      ctx.closePath(); ctx.fill();
      // Top face
      var dx = hd * sin * 0.5, dy = hd * cos * 0.4;
      ctx.fillStyle = colors[1];
      ctx.beginPath();
      ctx.moveTo(fl, ftop); ctx.lineTo(fr, ftop);
      ctx.lineTo(fr + dx, ftop - dy); ctx.lineTo(fl + dx, ftop - dy);
      ctx.closePath(); ctx.fill();
      // Right face
      if (sin > 0) {
        ctx.fillStyle = colors[2];
        ctx.beginPath();
        ctx.moveTo(fr, ftop); ctx.lineTo(fr + dx, ftop - dy);
        ctx.lineTo(fr + dx, fbot - dy); ctx.lineTo(fr, fbot);
        ctx.closePath(); ctx.fill();
      }
    }

    // Helper: draw windows on a face
    function drawWindows(x, y, w, h, cols, rows, color, glow) {
      var ww = w / (cols * 2 + 1), wh = h / (rows * 2 + 1);
      for (var r = 0; r < rows; r++) {
        for (var c = 0; c < cols; c++) {
          var wx = x + ww * (c * 2 + 1);
          var wy = y + wh * (r * 2 + 1);
          ctx.fillStyle = color;
          ctx.shadowColor = glow;
          ctx.shadowBlur = 6;
          ctx.fillRect(wx, wy, ww, wh);
        }
      }
      ctx.shadowBlur = 0;
    }

    // Helper: gradient sky
    function drawSky(W, H, colors) {
      var g = ctx.createLinearGradient(0, 0, 0, H);
      for (var i = 0; i < colors.length; i++) {
        g.addColorStop(i / (colors.length - 1), colors[i]);
      }
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
    }

    // Helper: stars
    function drawStars(W, H, count, t) {
      for (var i = 0; i < count; i++) {
        var sx = (i * 137.5 + 50) % W;
        var sy = (i * 97.3 + 20) % (H * 0.5);
        var alpha = 0.3 + 0.7 * Math.abs(Math.sin(t * 0.8 + i));
        ctx.fillStyle = 'rgba(255,255,255,' + alpha + ')';
        ctx.beginPath();
        ctx.arc(sx, sy, 1.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Helper: draw ground
    function drawGround(W, H, y, color1, color2) {
      var g = ctx.createLinearGradient(0, y, 0, H);
      g.addColorStop(0, color1);
      g.addColorStop(1, color2);
      ctx.fillStyle = g;
      ctx.fillRect(0, y, W, H - y);
    }

    // Helper: reflection
    function drawReflection(W, gy, H) {
      var g = ctx.createLinearGradient(0, gy, 0, H);
      g.addColorStop(0, 'rgba(0,245,160,0.04)');
      g.addColorStop(1, 'transparent');
      ctx.fillStyle = g;
      ctx.fillRect(0, gy, W, H - gy);
    }

        // ── SCENE 1: Luxury Glass Skyscraper ──
    function drawGlassTower(W, H, t) {
      var rot = t * 0.25;
      var cos = Math.cos(rot), sin = Math.sin(rot);
      var gy = H * 0.72, cx = W / 2;

      // Sky gradient
      var sky = ctx.createLinearGradient(0, 0, 0, gy);
      sky.addColorStop(0, '#020818'); sky.addColorStop(0.5, '#0a1535');
      sky.addColorStop(1, '#1a2a50');
      ctx.fillStyle = sky; ctx.fillRect(0, 0, W, gy);

      // Stars
      for (var s = 0; s < 90; s++) {
        var sx = (s * 137.5 + t * 2) % W, sy = (s * 73.1) % (gy * 0.6);
        var sa = 0.3 + 0.7 * Math.abs(Math.sin(t * 0.8 + s));
        ctx.fillStyle = 'rgba(200,220,255,' + sa * 0.5 + ')';
        ctx.beginPath(); ctx.arc(sx, sy, 0.8 + Math.sin(s) * 0.5, 0, Math.PI * 2); ctx.fill();
      }

      // Ground plane
      var gnd = ctx.createLinearGradient(0, gy, 0, H);
      gnd.addColorStop(0, '#0c1525'); gnd.addColorStop(1, '#040810');
      ctx.fillStyle = gnd; ctx.fillRect(0, gy, W, H - gy);

      // Perspective grid on ground
      ctx.strokeStyle = 'rgba(0,245,160,0.05)'; ctx.lineWidth = 0.5;
      for (var g = 0; g < 20; g++) {
        var yl = gy + g * g * 0.8;
        ctx.beginPath(); ctx.moveTo(0, yl); ctx.lineTo(W, yl); ctx.stroke();
      }
      for (var g = -15; g <= 15; g++) {
        ctx.beginPath(); ctx.moveTo(cx, gy); ctx.lineTo(cx + g * 60, H); ctx.stroke();
      }

      // 3D Building helper
      function draw3DBuilding(bx, bw, bh, bd, color, glassColor, neonColor) {
        var fx = bw / 2 * cos, fz = bd / 2 * sin * 0.5;
        var by = gy - bh;
        // Right side
        if (sin > 0) {
          var sg = ctx.createLinearGradient(bx + fx, by, bx + fx + fz, by);
          sg.addColorStop(0, color); sg.addColorStop(1, 'rgba(0,0,0,0.4)');
          ctx.fillStyle = sg;
          ctx.beginPath();
          ctx.moveTo(bx + fx, by); ctx.lineTo(bx + fx + fz, by - fz * 0.3);
          ctx.lineTo(bx + fx + fz, gy - fz * 0.3); ctx.lineTo(bx + fx, gy);
          ctx.closePath(); ctx.fill();
        }
        // Left side
        if (sin < 0) {
          var sg2 = ctx.createLinearGradient(bx - fx, by, bx - fx - Math.abs(fz), by);
          sg2.addColorStop(0, color); sg2.addColorStop(1, 'rgba(0,0,0,0.4)');
          ctx.fillStyle = sg2;
          ctx.beginPath();
          ctx.moveTo(bx - fx, by); ctx.lineTo(bx - fx + fz, by - Math.abs(fz) * 0.3);
          ctx.lineTo(bx - fx + fz, gy - Math.abs(fz) * 0.3); ctx.lineTo(bx - fx, gy);
          ctx.closePath(); ctx.fill();
        }
        // Front face
        var fg = ctx.createLinearGradient(bx - fx, by, bx + fx, gy);
        fg.addColorStop(0, glassColor); fg.addColorStop(1, color);
        ctx.fillStyle = fg;
        ctx.beginPath();
        ctx.moveTo(bx - fx, by); ctx.lineTo(bx + fx, by);
        ctx.lineTo(bx + fx, gy); ctx.lineTo(bx - fx, gy);
        ctx.closePath(); ctx.fill();
        // Top face
        ctx.fillStyle = 'rgba(100,180,255,0.08)';
        ctx.beginPath();
        ctx.moveTo(bx - fx, by); ctx.lineTo(bx - fx + fz, by - Math.abs(fz) * 0.3);
        ctx.lineTo(bx + fx + fz, by - Math.abs(fz) * 0.3); ctx.lineTo(bx + fx, by);
        ctx.closePath(); ctx.fill();
        // Glass panels
        var rows = Math.floor(bh / 16);
        var cols = Math.max(2, Math.floor(bw / 18));
        for (var r = 0; r < rows; r++) {
          for (var c = 0; c < cols; c++) {
            var on = Math.sin(t * 0.4 + r * 0.6 + c * 1.3 + bx * 0.01) > 0;
            var wx = bx - fx + 4 + c * (fx * 2 - 8) / cols;
            var wy = by + 4 + r * (bh - 8) / rows;
            ctx.fillStyle = on ? glassColor : 'rgba(20,40,80,0.4)';
            if (on) { ctx.shadowColor = glassColor; ctx.shadowBlur = 4; }
            ctx.fillRect(wx, wy, (fx * 2 - 12) / cols, bh / rows - 4);
            ctx.shadowBlur = 0;
          }
        }
        // Neon edge
        ctx.strokeStyle = neonColor; ctx.lineWidth = 1.5;
        ctx.shadowColor = neonColor; ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.moveTo(bx - fx, gy); ctx.lineTo(bx - fx, by);
        ctx.lineTo(bx + fx, by); ctx.lineTo(bx + fx, gy);
        ctx.stroke(); ctx.shadowBlur = 0;
      }

      // Background buildings
      var bgs = [{x:cx-220,w:40,h:90},{x:cx-160,w:35,h:120},{x:cx-100,w:30,h:70},{x:cx+100,w:35,h:100},{x:cx+160,w:40,h:80},{x:cx+220,w:30,h:110}];
      bgs.forEach(function(b,i) {
        draw3DBuilding(b.x, b.w, b.h, 20, 'rgba(10,18,35,0.95)', 'rgba(40,80,140,0.2)', 'rgba(0,150,255,0.15)');
      });

      // Main skyscraper
      draw3DBuilding(cx, 80, H * 0.55, 40, 'rgba(15,30,60,0.95)', 'rgba(0,180,255,0.35)', 'rgba(0,245,160,0.6)');

      // Spire
      ctx.fillStyle = 'rgba(180,220,255,0.8)';
      ctx.beginPath(); ctx.moveTo(cx, gy - H * 0.55 - 35); ctx.lineTo(cx - 3, gy - H * 0.55); ctx.lineTo(cx + 3, gy - H * 0.55); ctx.closePath(); ctx.fill();
      var ba = 0.4 + 0.6 * Math.abs(Math.sin(t * 2));
      ctx.fillStyle = 'rgba(255,50,50,' + ba + ')';
      ctx.shadowColor = 'rgba(255,50,50,0.8)'; ctx.shadowBlur = 15;
      ctx.beginPath(); ctx.arc(cx, gy - H * 0.55 - 35, 3, 0, Math.PI * 2); ctx.fill();
      ctx.shadowBlur = 0;

      // Side towers
      draw3DBuilding(cx - 110, 55, H * 0.3, 28, 'rgba(12,24,50,0.95)', 'rgba(0,160,220,0.3)', 'rgba(100,0,255,0.4)');
      draw3DBuilding(cx + 110, 50, H * 0.35, 25, 'rgba(12,24,50,0.95)', 'rgba(0,160,220,0.3)', 'rgba(255,0,100,0.4)');

      // Ground reflection
      ctx.globalAlpha = 0.15;
      ctx.scale(1, -0.3);
      ctx.translate(0, -gy * 4.3);
      draw3DBuilding(cx, 80, H * 0.3, 40, 'rgba(0,30,60,0.3)', 'rgba(0,100,200,0.1)', 'rgba(0,245,160,0.2)');
      ctx.setTransform(2, 0, 0, 2, 0, 0); // reset for retina
      ctx.globalAlpha = 1;
    }

    // ── SCENE 2: Gothic Cathedral ──
    function drawCastleLandscape(W, H, t) {
      var rot = t * 0.2;
      var cos = Math.cos(rot), sin = Math.sin(rot);
      var gy = H * 0.75, cx = W / 2;

      // Sunset sky
      var sky = ctx.createLinearGradient(0, 0, 0, gy);
      sky.addColorStop(0, '#0a0020'); sky.addColorStop(0.3, '#2d0a4e');
      sky.addColorStop(0.6, '#6b2070'); sky.addColorStop(0.85, '#ff5533');
      sky.addColorStop(1, '#ffaa44');
      ctx.fillStyle = sky; ctx.fillRect(0, 0, W, gy);

      // Stars
      for (var s = 0; s < 50; s++) {
        var sx = (s * 137.5) % W, sy = (s * 47.3) % (gy * 0.4);
        ctx.fillStyle = 'rgba(255,255,255,' + (0.2 + 0.3 * Math.abs(Math.sin(t + s))) + ')';
        ctx.beginPath(); ctx.arc(sx, sy, 0.7, 0, Math.PI * 2); ctx.fill();
      }

      // Mountains
      ctx.fillStyle = '#1a0a30';
      ctx.beginPath(); ctx.moveTo(0, gy);
      for (var m = 0; m <= W; m += 3) {
        ctx.lineTo(m, gy - 60 - Math.sin(m * 0.008) * 50 - Math.sin(m * 0.02) * 20);
      }
      ctx.lineTo(W, gy); ctx.closePath(); ctx.fill();

      // Ground
      var gnd = ctx.createLinearGradient(0, gy, 0, H);
      gnd.addColorStop(0, '#1a1a0a'); gnd.addColorStop(1, '#0a0a05');
      ctx.fillStyle = gnd; ctx.fillRect(0, gy, W, H - gy);

      // 3D Gothic building parts
      function drawBlock(bx, by, bw, bh, bd, col) {
        var fx = bw/2 * Math.abs(cos), fz = bd/2 * sin * 0.4;
        // Side
        ctx.fillStyle = col;
        ctx.globalAlpha = 0.6;
        ctx.beginPath();
        ctx.moveTo(bx + fx, by); ctx.lineTo(bx + fx + fz, by - Math.abs(fz)*0.2);
        ctx.lineTo(bx + fx + fz, by + bh); ctx.lineTo(bx + fx, by + bh);
        ctx.closePath(); ctx.fill();
        ctx.globalAlpha = 1;
        // Front
        var fg = ctx.createLinearGradient(bx, by, bx, by + bh);
        fg.addColorStop(0, col); fg.addColorStop(1, '#0a0a15');
        ctx.fillStyle = fg;
        ctx.fillRect(bx - fx, by, fx * 2, bh);
      }

      // Main nave
      drawBlock(cx, gy - 150, 120, 150, 50, '#2a2235');
      // Central tower
      drawBlock(cx, gy - 250, 50, 250, 30, '#352a40');
      // Spire
      ctx.fillStyle = '#8a7090';
      ctx.beginPath(); ctx.moveTo(cx, gy - 310); ctx.lineTo(cx - 15, gy - 250); ctx.lineTo(cx + 15, gy - 250); ctx.closePath(); ctx.fill();
      // Cross on top
      ctx.strokeStyle = '#ffd700'; ctx.lineWidth = 2;
      ctx.shadowColor = '#ffd700'; ctx.shadowBlur = 8;
      ctx.beginPath(); ctx.moveTo(cx, gy - 325); ctx.lineTo(cx, gy - 310); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 6, gy - 320); ctx.lineTo(cx + 6, gy - 320); ctx.stroke();
      ctx.shadowBlur = 0;
      // Left tower
      drawBlock(cx - 80, gy - 200, 35, 200, 25, '#302840');
      ctx.fillStyle = '#6a5a7a';
      ctx.beginPath(); ctx.moveTo(cx - 80, gy - 230); ctx.lineTo(cx - 97, gy - 200); ctx.lineTo(cx - 63, gy - 200); ctx.closePath(); ctx.fill();
      // Right tower
      drawBlock(cx + 80, gy - 200, 35, 200, 25, '#302840');
      ctx.fillStyle = '#6a5a7a';
      ctx.beginPath(); ctx.moveTo(cx + 80, gy - 230); ctx.lineTo(cx + 63, gy - 200); ctx.lineTo(cx + 97, gy - 200); ctx.closePath(); ctx.fill();

      // Rose window (center)
      var rwx = cx, rwy = gy - 130;
      ctx.strokeStyle = 'rgba(255,180,50,0.7)'; ctx.lineWidth = 1.5;
      ctx.shadowColor = 'rgba(255,180,50,0.5)'; ctx.shadowBlur = 10;
      ctx.beginPath(); ctx.arc(rwx, rwy, 20, 0, Math.PI * 2); ctx.stroke();
      for (var p = 0; p < 8; p++) {
        var a = p * Math.PI / 4 + t * 0.3;
        ctx.beginPath();
        ctx.moveTo(rwx + Math.cos(a) * 8, rwy + Math.sin(a) * 8);
        ctx.lineTo(rwx + Math.cos(a) * 20, rwy + Math.sin(a) * 20);
        ctx.stroke();
      }
      // Stained glass glow
      var sg = ctx.createRadialGradient(rwx, rwy, 2, rwx, rwy, 22);
      sg.addColorStop(0, 'rgba(255,200,50,0.3)'); sg.addColorStop(0.5, 'rgba(200,50,150,0.15)');
      sg.addColorStop(1, 'transparent');
      ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(rwx, rwy, 22, 0, Math.PI * 2); ctx.fill();
      ctx.shadowBlur = 0;

      // Gothic windows on towers
      for (var tw = -1; tw <= 1; tw += 2) {
        for (var wr = 0; wr < 6; wr++) {
          var wxx = cx + tw * 80, wyy = gy - 40 - wr * 25;
          ctx.fillStyle = 'rgba(255,180,60,' + (0.2 + 0.2 * Math.sin(t + wr)) + ')';
          ctx.beginPath();
          ctx.moveTo(wxx - 5, wyy); ctx.lineTo(wxx, wyy - 10); ctx.lineTo(wxx + 5, wyy);
          ctx.lineTo(wxx + 5, wyy + 10); ctx.lineTo(wxx - 5, wyy + 10);
          ctx.closePath(); ctx.fill();
        }
      }

      // Buttresses
      ctx.fillStyle = '#252030';
      for (var bt = -1; bt <= 1; bt += 2) {
        ctx.beginPath();
        ctx.moveTo(cx + bt * 60, gy); ctx.lineTo(cx + bt * 60, gy - 80);
        ctx.lineTo(cx + bt * 80, gy); ctx.closePath(); ctx.fill();
      }
    }

    // ── SCENE 3: Modern Luxury Villa ──
    function drawModernVilla(W, H, t) {
      var rot = t * 0.2;
      var cos = Math.cos(rot), sin = Math.sin(rot);
      var gy = H * 0.65, cx = W / 2;

      // Warm sky
      var sky = ctx.createLinearGradient(0, 0, 0, gy);
      sky.addColorStop(0, '#1a2a4a'); sky.addColorStop(0.6, '#3a5a8a');
      sky.addColorStop(0.85, '#ff8844'); sky.addColorStop(1, '#ffcc77');
      ctx.fillStyle = sky; ctx.fillRect(0, 0, W, gy);

      // Sun
      var sunG = ctx.createRadialGradient(W * 0.75, gy * 0.85, 5, W * 0.75, gy * 0.85, 60);
      sunG.addColorStop(0, 'rgba(255,200,100,0.9)'); sunG.addColorStop(0.4, 'rgba(255,150,50,0.4)');
      sunG.addColorStop(1, 'transparent');
      ctx.fillStyle = sunG;
      ctx.beginPath(); ctx.arc(W * 0.75, gy * 0.85, 60, 0, Math.PI * 2); ctx.fill();

      // Lawn
      var lawn = ctx.createLinearGradient(0, gy, 0, H);
      lawn.addColorStop(0, '#1a3a1a'); lawn.addColorStop(1, '#0a1a0a');
      ctx.fillStyle = lawn; ctx.fillRect(0, gy, W, H - gy);

      // Pool
      ctx.fillStyle = 'rgba(0,150,200,0.25)';
      ctx.fillRect(cx - 100, gy + 15, 200, 40);
      // Pool shimmer
      for (var ps = 0; ps < 15; ps++) {
        var px = cx - 95 + ps * 13;
        var pa = 0.15 + 0.15 * Math.sin(t * 2 + ps * 0.8);
        ctx.fillStyle = 'rgba(100,220,255,' + pa + ')';
        ctx.fillRect(px, gy + 20 + Math.sin(t + ps) * 3, 8, 2);
      }

      // 3D villa block
      function drawVillaBlock(bx, by, bw, bh, bd, mainCol, accentCol) {
        var fx = bw/2 * Math.abs(cos), fz = bd/2 * sin * 0.5;
        // Side face
        if (sin > 0) {
          ctx.fillStyle = accentCol;
          ctx.beginPath();
          ctx.moveTo(bx + fx, by); ctx.lineTo(bx + fx + fz, by - Math.abs(fz)*0.2);
          ctx.lineTo(bx + fx + fz, by + bh); ctx.lineTo(bx + fx, by + bh);
          ctx.closePath(); ctx.fill();
        }
        if (sin < 0) {
          ctx.fillStyle = accentCol;
          ctx.beginPath();
          ctx.moveTo(bx - fx, by); ctx.lineTo(bx - fx + fz, by - Math.abs(fz)*0.2);
          ctx.lineTo(bx - fx + fz, by + bh); ctx.lineTo(bx - fx, by + bh);
          ctx.closePath(); ctx.fill();
        }
        // Front face
        var fg = ctx.createLinearGradient(bx - fx, by, bx + fx, by + bh);
        fg.addColorStop(0, mainCol); fg.addColorStop(1, '#1a1a1a');
        ctx.fillStyle = fg;
        ctx.fillRect(bx - fx, by, fx * 2, bh);
        // Roof
        ctx.fillStyle = 'rgba(60,60,60,0.9)';
        ctx.beginPath();
        ctx.moveTo(bx - fx - 5, by); ctx.lineTo(bx - fx + fz - 5, by - Math.abs(fz)*0.2);
        ctx.lineTo(bx + fx + fz + 5, by - Math.abs(fz)*0.2); ctx.lineTo(bx + fx + 5, by);
        ctx.closePath(); ctx.fill();
      }

      // Main building (2 story)
      drawVillaBlock(cx, gy - 120, 160, 120, 60, '#e8e0d0', '#c8c0b0');
      // Garage wing
      drawVillaBlock(cx - 120, gy - 60, 80, 60, 40, '#d8d0c0', '#b8b0a0');
      // Upper floor accent
      drawVillaBlock(cx + 30, gy - 150, 100, 30, 50, '#f0e8d8', '#d0c8b8');

      // Glass windows (large modern panels)
      var windows = [
        {x: cx-60, y: gy-110, w: 35, h: 45}, {x: cx-15, y: gy-110, w: 35, h: 45},
        {x: cx+25, y: gy-110, w: 35, h: 45},
        {x: cx-50, y: gy-55, w: 100, h: 45}
      ];
      windows.forEach(function(w, i) {
        var glow = 0.3 + 0.2 * Math.sin(t * 0.5 + i);
        ctx.fillStyle = 'rgba(80,180,255,' + glow + ')';
        ctx.shadowColor = 'rgba(80,180,255,0.4)'; ctx.shadowBlur = 6;
        ctx.fillRect(w.x, w.y, w.w, w.h);
        ctx.shadowBlur = 0;
        // Window frame
        ctx.strokeStyle = 'rgba(200,200,200,0.3)'; ctx.lineWidth = 1;
        ctx.strokeRect(w.x, w.y, w.w, w.h);
      });

      // Entrance door
      ctx.fillStyle = '#3a2a1a';
      ctx.fillRect(cx - 8, gy - 35, 16, 35);
      // Door light
      ctx.fillStyle = 'rgba(255,200,100,' + (0.5 + 0.3 * Math.sin(t)) + ')';
      ctx.shadowColor = 'rgba(255,200,100,0.5)'; ctx.shadowBlur = 12;
      ctx.beginPath(); ctx.arc(cx, gy - 40, 4, 0, Math.PI * 2); ctx.fill();
      ctx.shadowBlur = 0;

      // Trees
      for (var tr = 0; tr < 4; tr++) {
        var tx = [cx - 200, cx - 170, cx + 170, cx + 200][tr];
        ctx.fillStyle = '#1a0a05';
        ctx.fillRect(tx - 3, gy - 30, 6, 30);
        ctx.fillStyle = '#1a4a1a';
        ctx.beginPath(); ctx.arc(tx, gy - 40, 18 + Math.sin(tr) * 5, 0, Math.PI * 2); ctx.fill();
      }

      // Driveway
      ctx.fillStyle = 'rgba(60,60,60,0.3)';
      ctx.beginPath();
      ctx.moveTo(cx - 20, gy); ctx.lineTo(cx + 20, gy);
      ctx.lineTo(cx + 60, H); ctx.lineTo(cx - 60, H);
      ctx.closePath(); ctx.fill();
    }

    // ── SCENE 4: Futuristic Skyscraper Complex ──
    function drawFuturisticCity(W, H, t) {
      var rot = t * 0.15;
      var cos = Math.cos(rot), sin = Math.sin(rot);
      var gy = H * 0.7, cx = W / 2;

      // Dark sky
      var sky = ctx.createLinearGradient(0, 0, 0, gy);
      sky.addColorStop(0, '#010012'); sky.addColorStop(0.5, '#0a0a30');
      sky.addColorStop(1, '#151540');
      ctx.fillStyle = sky; ctx.fillRect(0, 0, W, gy);
      for (var s = 0; s < 100; s++) {
        var sx = (s * 137.5 + t) % W, sy = (s * 73.1) % (gy * 0.5);
        ctx.fillStyle = 'rgba(200,200,255,' + (0.2 + 0.4 * Math.abs(Math.sin(t + s))) + ')';
        ctx.beginPath(); ctx.arc(sx, sy, 0.6, 0, Math.PI * 2); ctx.fill();
      }

      // Ground with neon grid
      ctx.fillStyle = '#060618'; ctx.fillRect(0, gy, W, H - gy);
      ctx.strokeStyle = 'rgba(0,245,160,0.06)'; ctx.lineWidth = 0.5;
      for (var g = 0; g < 25; g++) {
        ctx.beginPath(); ctx.moveTo(0, gy + g * g * 0.6); ctx.lineTo(W, gy + g * g * 0.6); ctx.stroke();
      }
      for (var g = -15; g <= 15; g++) {
        ctx.beginPath(); ctx.moveTo(cx, gy); ctx.lineTo(cx + g * 55, H); ctx.stroke();
      }

      // 3D futuristic building
      function drawFutureBuilding(bx, bw, bh, neonCol) {
        var fx = bw/2 * Math.abs(cos), fz = bw * 0.3 * sin * 0.5;
        var by = gy - bh;
        // Side
        ctx.fillStyle = 'rgba(8,12,30,0.95)';
        ctx.beginPath();
        ctx.moveTo(bx + fx, by); ctx.lineTo(bx + fx + fz, by - Math.abs(fz)*0.2);
        ctx.lineTo(bx + fx + fz, gy); ctx.lineTo(bx + fx, gy);
        ctx.closePath(); ctx.fill();
        // Front
        ctx.fillStyle = 'rgba(10,15,35,0.95)';
        ctx.fillRect(bx - fx, by, fx * 2, bh);
        // Neon edges
        ctx.strokeStyle = neonCol; ctx.lineWidth = 1.5;
        ctx.shadowColor = neonCol; ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.moveTo(bx - fx, gy); ctx.lineTo(bx - fx, by);
        ctx.lineTo(bx + fx, by); ctx.lineTo(bx + fx, gy);
        ctx.stroke();
        // Horizontal neon stripes
        for (var ns = 0; ns < 4; ns++) {
          var nsy = by + bh * (0.2 + ns * 0.2) + Math.sin(t + ns + bx * 0.01) * 3;
          ctx.beginPath(); ctx.moveTo(bx - fx + 2, nsy); ctx.lineTo(bx + fx - 2, nsy); ctx.stroke();
        }
        ctx.shadowBlur = 0;
        // Windows
        var rows = Math.floor(bh / 14), cols = Math.max(2, Math.floor(bw / 16));
        for (var r = 0; r < rows; r++) {
          for (var c = 0; c < cols; c++) {
            var on = Math.sin(t * 0.3 + r * 0.5 + c * 0.9 + bx * 0.02) > 0.3;
            if (!on) continue;
            ctx.fillStyle = 'rgba(150,200,255,0.15)';
            ctx.fillRect(bx - fx + 3 + c * (fx * 2 - 6) / cols, by + 3 + r * (bh - 6) / rows, (fx * 2 - 10) / cols, bh / rows - 4);
          }
        }
      }

      // Building array
      var neons = ['#ff0066','#00f5a0','#00d4ff','#7c3aed','#ff6600','#00f5a0','#ff0066','#00d4ff'];
      var blds = [
        {x:cx-250,w:40,h:120},{x:cx-180,w:50,h:180},{x:cx-110,w:45,h:150},
        {x:cx-40,w:55,h:220},{x:cx+40,w:60,h:280},{x:cx+110,w:50,h:200},
        {x:cx+180,w:45,h:160},{x:cx+250,w:40,h:130}
      ];
      blds.forEach(function(b,i) { drawFutureBuilding(b.x, b.w, b.h, neons[i]); });

      // Flying vehicles
      for (var v = 0; v < 4; v++) {
        var vx = ((t * (30 + v * 12) + v * 200) % (W + 100)) - 50;
        var vy = H * 0.15 + v * 35 + Math.sin(t + v) * 8;
        ctx.fillStyle = neons[v]; ctx.shadowColor = neons[v]; ctx.shadowBlur = 10;
        ctx.beginPath(); ctx.arc(vx, vy, 2.5, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = neons[v]; ctx.globalAlpha = 0.3; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(vx, vy); ctx.lineTo(vx - 35, vy + 1); ctx.stroke();
        ctx.globalAlpha = 1; ctx.shadowBlur = 0;
      }
    }

    // ── SCENE 5: Corporate Tower Complex ──
    function drawDataCenter(W, H, t) {
      var rot = t * 0.2;
      var cos = Math.cos(rot), sin = Math.sin(rot);
      var gy = H * 0.68, cx = W / 2;

      // Cool sky
      var sky = ctx.createLinearGradient(0, 0, 0, gy);
      sky.addColorStop(0, '#0a1525'); sky.addColorStop(0.7, '#2a4a6a');
      sky.addColorStop(1, '#5a8aaa');
      ctx.fillStyle = sky; ctx.fillRect(0, 0, W, gy);

      // Clouds
      for (var cl = 0; cl < 5; cl++) {
        var clx = ((cl * 180 + t * 8) % (W + 200)) - 100;
        var cly = 40 + cl * 25;
        ctx.fillStyle = 'rgba(200,220,240,0.06)';
        ctx.beginPath(); ctx.ellipse(clx, cly, 60 + cl * 10, 12, 0, 0, Math.PI * 2); ctx.fill();
      }

      // Ground (plaza)
      ctx.fillStyle = '#1a1e25'; ctx.fillRect(0, gy, W, H - gy);
      // Plaza grid
      ctx.strokeStyle = 'rgba(200,200,200,0.04)'; ctx.lineWidth = 0.5;
      for (var g = 0; g < 20; g++) {
        ctx.beginPath(); ctx.moveTo(0, gy + g * 8); ctx.lineTo(W, gy + g * 8); ctx.stroke();
      }

      // 3D corporate building
      function drawCorpBuilding(bx, bw, bh, bd, glassCol, frameCol) {
        var fx = bw/2 * Math.abs(cos), fz = bd/2 * sin * 0.5;
        var by = gy - bh;
        // Right side
        ctx.fillStyle = 'rgba(30,40,55,0.95)';
        ctx.beginPath();
        ctx.moveTo(bx + fx, by); ctx.lineTo(bx + fx + fz, by - Math.abs(fz)*0.15);
        ctx.lineTo(bx + fx + fz, gy); ctx.lineTo(bx + fx, gy);
        ctx.closePath(); ctx.fill();
        // Front
        var fg = ctx.createLinearGradient(bx, by, bx, gy);
        fg.addColorStop(0, 'rgba(45,55,70,0.95)'); fg.addColorStop(1, 'rgba(25,30,40,0.98)');
        ctx.fillStyle = fg;
        ctx.fillRect(bx - fx, by, fx * 2, bh);
        // Glass curtain wall
        var rows = Math.floor(bh / 12), cols = Math.max(3, Math.floor(bw / 12));
        for (var r = 0; r < rows; r++) {
          for (var c = 0; c < cols; c++) {
            var on = Math.sin(t * 0.35 + r * 0.5 + c * 0.8 + bx * 0.01) > -0.2;
            ctx.fillStyle = on ? glassCol : 'rgba(15,20,30,0.5)';
            if (on) { ctx.shadowColor = glassCol; ctx.shadowBlur = 2; }
            ctx.fillRect(bx - fx + 2 + c * (fx * 2 - 4) / cols, by + 2 + r * (bh - 4) / rows, (fx * 2 - 6) / cols, bh / rows - 3);
            ctx.shadowBlur = 0;
          }
        }
        // Frame
        ctx.strokeStyle = frameCol; ctx.lineWidth = 1;
        ctx.strokeRect(bx - fx, by, fx * 2, bh);
      }

      // Main tower
      drawCorpBuilding(cx, 75, H * 0.52, 35, 'rgba(120,180,220,0.3)', 'rgba(150,180,200,0.3)');
      // Left wing
      drawCorpBuilding(cx - 90, 60, H * 0.3, 30, 'rgba(100,160,200,0.25)', 'rgba(130,160,180,0.3)');
      // Right wing
      drawCorpBuilding(cx + 90, 60, H * 0.35, 30, 'rgba(100,160,200,0.25)', 'rgba(130,160,180,0.3)');
      // Skybridge connecting them
      var sby = gy - H * 0.22;
      ctx.fillStyle = 'rgba(50,65,85,0.9)';
      ctx.fillRect(cx - 90, sby, 180, 12);
      ctx.strokeStyle = 'rgba(120,180,220,0.3)'; ctx.lineWidth = 0.5;
      ctx.strokeRect(cx - 90, sby, 180, 12);
      // Antenna
      ctx.strokeStyle = 'rgba(180,180,200,0.6)'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(cx, gy - H * 0.52); ctx.lineTo(cx, gy - H * 0.52 - 40); ctx.stroke();
      // Blinking light
      var la = 0.5 + 0.5 * Math.sin(t * 3);
      ctx.fillStyle = 'rgba(255,0,0,' + la + ')';
      ctx.shadowColor = 'rgba(255,0,0,0.8)'; ctx.shadowBlur = 10;
      ctx.beginPath(); ctx.arc(cx, gy - H * 0.52 - 40, 3, 0, Math.PI * 2); ctx.fill();
      ctx.shadowBlur = 0;

      // Small buildings in back
      var smalls = [{x:cx-200,w:35,h:70},{x:cx-150,w:30,h:90},{x:cx+150,w:35,h:80},{x:cx+200,w:30,h:60}];
      smalls.forEach(function(s) { drawCorpBuilding(s.x, s.w, s.h, 20, 'rgba(80,120,160,0.2)', 'rgba(100,120,140,0.2)'); });

      // Landscape trees
      for (var tr = 0; tr < 6; tr++) {
        var tx = cx - 130 + tr * 52;
        if (Math.abs(tx - cx) < 45) continue;
        ctx.fillStyle = '#1a3020';
        ctx.beginPath(); ctx.arc(tx, gy + 2, 8, Math.PI, 0); ctx.fill();
        ctx.fillStyle = '#0a1810';
        ctx.fillRect(tx - 1.5, gy + 2, 3, 8);
      }
    }

    // ── SCENE 6: Waterfront Residential Tower ──
    function drawLandscapePavilion(W, H, t) {
      var rot = t * 0.18;
      var cos = Math.cos(rot), sin = Math.sin(rot);
      var gy = H * 0.6, cx = W / 2;

      // Evening sky
      var sky = ctx.createLinearGradient(0, 0, 0, gy);
      sky.addColorStop(0, '#0a0a2a'); sky.addColorStop(0.4, '#1a2a5a');
      sky.addColorStop(0.7, '#4a3a6a'); sky.addColorStop(0.9, '#ff6644');
      sky.addColorStop(1, '#ffaa55');
      ctx.fillStyle = sky; ctx.fillRect(0, 0, W, gy);

      // Sun setting
      var sunG = ctx.createRadialGradient(cx, gy, 5, cx, gy, 80);
      sunG.addColorStop(0, 'rgba(255,180,80,0.8)'); sunG.addColorStop(0.3, 'rgba(255,120,50,0.3)');
      sunG.addColorStop(1, 'transparent');
      ctx.fillStyle = sunG; ctx.beginPath(); ctx.arc(cx, gy, 80, 0, Math.PI * 2); ctx.fill();

      // Water
      var water = ctx.createLinearGradient(0, gy, 0, H);
      water.addColorStop(0, '#0a2a4a'); water.addColorStop(0.5, '#0a1a3a');
      water.addColorStop(1, '#050a1a');
      ctx.fillStyle = water; ctx.fillRect(0, gy, W, H - gy);

      // Water ripples
      ctx.strokeStyle = 'rgba(255,180,100,0.08)'; ctx.lineWidth = 0.5;
      for (var r = 0; r < 15; r++) {
        var ry = gy + 8 + r * 7;
        ctx.beginPath();
        for (var rx = 0; rx < W; rx += 3) {
          var rvy = ry + Math.sin(rx * 0.03 + t * 1.5 + r * 0.5) * 2;
          rx === 0 ? ctx.moveTo(rx, rvy) : ctx.lineTo(rx, rvy);
        }
        ctx.stroke();
      }

      // Main residential tower
      function drawResTower(bx, bw, bh, col1, col2, balconyCol) {
        var fx = bw/2 * Math.abs(cos), fz = bw * 0.35 * sin * 0.5;
        var by = gy - bh;
        // Side
        ctx.fillStyle = col2;
        ctx.beginPath();
        ctx.moveTo(bx + fx, by); ctx.lineTo(bx + fx + fz, by - Math.abs(fz)*0.15);
        ctx.lineTo(bx + fx + fz, gy); ctx.lineTo(bx + fx, gy);
        ctx.closePath(); ctx.fill();
        // Front
        var fg = ctx.createLinearGradient(bx, by, bx, gy);
        fg.addColorStop(0, col1); fg.addColorStop(1, col2);
        ctx.fillStyle = fg;
        ctx.fillRect(bx - fx, by, fx * 2, bh);
        // Balconies
        for (var bl = 0; bl < Math.floor(bh / 20); bl++) {
          var bly = by + 10 + bl * 20;
          ctx.fillStyle = balconyCol;
          ctx.fillRect(bx - fx - 4, bly, fx * 2 + 8, 3);
        }
        // Windows with warm light
        var rows = Math.floor(bh / 20), cols = Math.max(2, Math.floor(bw / 18));
        for (var r = 0; r < rows; r++) {
          for (var c = 0; c < cols; c++) {
            var on = Math.sin(t * 0.3 + r * 0.8 + c * 1.5 + bx * 0.01) > 0;
            var warmth = on ? 'rgba(255,200,100,0.4)' : 'rgba(30,50,80,0.3)';
            ctx.fillStyle = warmth;
            if (on) { ctx.shadowColor = 'rgba(255,200,100,0.3)'; ctx.shadowBlur = 4; }
            ctx.fillRect(bx - fx + 4 + c * (fx * 2 - 8) / cols, by + 5 + r * 20, (fx * 2 - 12) / cols, 12);
            ctx.shadowBlur = 0;
          }
        }
        // Penthouse glass top
        ctx.fillStyle = 'rgba(100,200,255,0.2)';
        ctx.shadowColor = 'rgba(100,200,255,0.3)'; ctx.shadowBlur = 8;
        ctx.fillRect(bx - fx + 2, by, fx * 2 - 4, 15);
        ctx.shadowBlur = 0;
      }

      // Main tower
      drawResTower(cx, 70, H * 0.48, 'rgba(60,70,85,0.95)', 'rgba(35,40,55,0.98)', 'rgba(180,180,190,0.3)');
      // Left companion
      drawResTower(cx - 100, 45, H * 0.32, 'rgba(50,60,75,0.95)', 'rgba(30,35,50,0.98)', 'rgba(160,160,170,0.3)');
      // Right companion
      drawResTower(cx + 100, 50, H * 0.38, 'rgba(50,60,75,0.95)', 'rgba(30,35,50,0.98)', 'rgba(160,160,170,0.3)');

      // Waterfront walkway
      ctx.fillStyle = 'rgba(60,55,50,0.7)';
      ctx.fillRect(cx - 180, gy - 3, 360, 6);

      // Reflection in water
      ctx.globalAlpha = 0.12;
      ctx.save();
      ctx.translate(0, gy * 2);
      ctx.scale(1, -0.4);
      drawResTower(cx, 70, H * 0.3, 'rgba(40,50,65,0.5)', 'rgba(20,25,35,0.5)', 'rgba(100,100,110,0.1)');
      ctx.restore();
      ctx.setTransform(2, 0, 0, 2, 0, 0);
      ctx.globalAlpha = 1;

      // Palm trees
      for (var pt = 0; pt < 4; pt++) {
        var px = [cx - 160, cx - 140, cx + 140, cx + 160][pt];
        ctx.strokeStyle = '#3a2a1a'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(px, gy); ctx.quadraticCurveTo(px + (pt < 2 ? -5 : 5), gy - 30, px + (pt < 2 ? -3 : 3), gy - 50); ctx.stroke();
        // Fronds
        for (var fr = 0; fr < 5; fr++) {
          var fa = fr * Math.PI / 3 - Math.PI / 3 + Math.sin(t * 0.5 + fr) * 0.1;
          ctx.strokeStyle = '#2a5a2a'; ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(px + (pt < 2 ? -3 : 3), gy - 50);
          ctx.quadraticCurveTo(px + Math.cos(fa) * 20, gy - 50 + Math.sin(fa) * 15, px + Math.cos(fa) * 30, gy - 45 + Math.sin(fa) * 25);
          ctx.stroke();
        }
      }
    }


  });
