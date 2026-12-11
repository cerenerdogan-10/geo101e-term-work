function openApp(evt, appName) {
  var i, x, tablinks;
  x = document.getElementsByClassName("app-tab");
  for (i = 0; i < x.length; i++) {
    x[i].style.display = "none";
  }
  tablinks = document.getElementsByClassName("tablink");
  for (i = 0; i < tablinks.length; i++) {
    tablinks[i].className = tablinks[i].className.replace(" w3-dark-grey", "");
  }
  document.getElementById(appName).style.display = "block";
  evt.currentTarget.firstElementChild.className += " w3-dark-grey";
}

document.getElementById("defaultTab").click();

function calcFirstProblem() {
  var xA = parseFloat(document.getElementById("xA1").value);
  var yA = parseFloat(document.getElementById("yA1").value);
  var sAB = parseFloat(document.getElementById("sAB1").value);
  var tAB = parseFloat(document.getElementById("tAB1").value);
  var out = document.getElementById("res1");

  if (isNaN(xA) || isNaN(yA) || isNaN(sAB) || isNaN(tAB)) {
    out.style.display = "block";
    out.innerHTML = "<span class='w3-text-red'>Please fill in all fields with valid numbers.</span>";
    return;
  }

  if (sAB < 0) {
    out.style.display = "block";
    out.innerHTML = "<span class='w3-text-red'>Horizontal distance (S<sub>AB</sub>) cannot be negative.</span>";
    return;
  }

  var rad = tAB * (Math.PI / 200);
  var xB = xA + sAB * Math.cos(rad);
  var yB = yA + sAB * Math.sin(rad);

  out.style.display = "block";
  out.innerHTML =
    "<strong>Results:</strong><br>" +
    "X<sub>B</sub> = " + xB.toFixed(3) + " m<br>" +
    "Y<sub>B</sub> = " + yB.toFixed(3) + " m";
}

function calcSecondProblem() {
  var xA = parseFloat(document.getElementById("xA2").value);
  var yA = parseFloat(document.getElementById("yA2").value);
  var xB = parseFloat(document.getElementById("xB2").value);
  var yB = parseFloat(document.getElementById("yB2").value);
  var out = document.getElementById("res2");

  if (isNaN(xA) || isNaN(yA) || isNaN(xB) || isNaN(yB)) {
    out.style.display = "block";
    out.innerHTML = "<span class='w3-text-red'>Please fill in all coordinate fields.</span>";
    return;
  }

  var dx = xB - xA;
  var dy = yB - yA;
  var sAB = Math.sqrt(dx * dx + dy * dy);

  if (sAB === 0) {
    out.style.display = "block";
    out.innerHTML = "<span class='w3-text-red'>Point A and Point B cannot have the exact same coordinates.</span>";
    return;
  }

  var tAB = 0;

  if (dx === 0 && dy > 0) {
    tAB = 100;
  } else if (dx === 0 && dy < 0) {
    tAB = 300;
  } else if (dy === 0 && dx > 0) {
    tAB = 0;
  } else if (dy === 0 && dx < 0) {
    tAB = 200;
  } else {
    var baseAngle = Math.atan(Math.abs(dy / dx)) * (200 / Math.PI);

    if (dx > 0 && dy > 0) {
      tAB = baseAngle;
    } else if (dx < 0 && dy > 0) {
      tAB = 200 - baseAngle;
    } else if (dx < 0 && dy < 0) {
      tAB = 200 + baseAngle;
    } else if (dx > 0 && dy < 0) {
      tAB = 400 - baseAngle;
    }
  }

  var tBA = (tAB < 200) ? (tAB + 200) : (tAB - 200);

  out.style.display = "block";
  out.innerHTML =
    "<strong>Results:</strong><br>" +
    "Distance S<sub>AB</sub> = " + sAB.toFixed(3) + " m<br>" +
    "Azimuth t<sub>AB</sub> = " + tAB.toFixed(4) + " grad<br>" +
    "Back Azimuth t<sub>BA</sub> = " + tBA.toFixed(4) + " grad";
}

function calcCoordTransform() {
  var lx1 = parseFloat(document.getElementById("lx1").value);
  var ly1 = parseFloat(document.getElementById("ly1").value);
  var tx1 = parseFloat(document.getElementById("tx1").value);
  var ty1 = parseFloat(document.getElementById("ty1").value);

  var lx2 = parseFloat(document.getElementById("lx2").value);
  var ly2 = parseFloat(document.getElementById("ly2").value);
  var tx2 = parseFloat(document.getElementById("tx2").value);
  var ty2 = parseFloat(document.getElementById("ty2").value);

  var lxp = parseFloat(document.getElementById("lxp").value);
  var lyp = parseFloat(document.getElementById("lyp").value);

  var out = document.getElementById("resTransform");

  if (
    isNaN(lx1) || isNaN(ly1) || isNaN(tx1) || isNaN(ty1) ||
    isNaN(lx2) || isNaN(ly2) || isNaN(tx2) || isNaN(ty2) ||
    isNaN(lxp) || isNaN(lyp)
  ) {
    out.style.display = "block";
    out.innerHTML = "<span class='w3-text-red'>Please enter all coordinates for Point 1, Point 2, and Point P.</span>";
    return;
  }

  var dx = lx2 - lx1;
  var dy = ly2 - ly1;
  var dX = tx2 - tx1;
  var dY = ty2 - ty1;

  var denom = dx * dx + dy * dy;

  if (denom === 0) {
    out.style.display = "block";
    out.innerHTML = "<span class='w3-text-red'>Common points 1 and 2 cannot have the same local coordinates.</span>";
    return;
  }

  var a = (dX * dx + dY * dy) / denom;
  var b = (dY * dx - dX * dy) / denom;

  var x0 = tx1 - (a * lx1 - b * ly1);
  var y0 = ty1 - (b * lx1 + a * ly1);

  var scale = Math.sqrt(a * a + b * b);
  var rotationGrad = Math.atan2(b, a) * (200 / Math.PI);
  if (rotationGrad < 0) {
    rotationGrad = rotationGrad + 400;
  }

  var xNew = x0 + a * lxp - b * lyp;
  var yNew = y0 + b * lxp + a * lyp;

  out.style.display = "block";
  out.innerHTML =
    "<strong>Transformed Point P:</strong><br>" +
    "X<sub>P</sub> = " + xNew.toFixed(3) + " m<br>" +
    "Y<sub>P</sub> = " + yNew.toFixed(3) + " m<br><br>" +
    "<span class='w3-small w3-text-dark-grey'>" +
    "<strong>Parameters:</strong> a = " + a.toFixed(5) + ", b = " + b.toFixed(5) +
    " | Scale (m) = " + scale.toFixed(5) +
    " | Rotation = " + rotationGrad.toFixed(4) + " grad" +
    "</span>";
}