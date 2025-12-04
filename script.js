let reports=[];
let useFrontCamera = true;
const video=document.getElementById("camera");
const canvas=document.createElement("canvas");
let clickedImage="";

function toggleMenu(){
    let box=document.getElementById("menuBox");
    box.style.display = box.style.display=="block" ? "none":"block";
}

// CAMERA
async function startCamera(){
    if(video.srcObject){video.srcObject.getTracks().forEach(track=>track.stop());}
    const constraints={video:{facingMode: useFrontCamera ? "user" : "environment"}};
    try{
        const stream=await navigator.mediaDevices.getUserMedia(constraints);
        video.srcObject=stream;
    }catch(e){alert("Camera Error: "+e);}
}
startCamera();
function switchCamera(){useFrontCamera=!useFrontCamera;startCamera();}
function capturePhoto(){
    canvas.width=video.videoWidth;
    canvas.height=video.videoHeight;
    let ctx=canvas.getContext("2d");
    ctx.drawImage(video,0,0,canvas.width,canvas.height);
    clickedImage=canvas.toDataURL("image/png");
    document.getElementById("capturedImage").src=clickedImage;
    document.getElementById("capturedImage").style.display="block";
}

// LOCATION
let latitude="",longitude="";
navigator.geolocation.getCurrentPosition(p=>{
    latitude=p.coords.latitude; longitude=p.coords.longitude;
    document.getElementById("locationText").innerText="📍 Location: "+latitude+", "+longitude;
});

// SEND REPORT
function sendReport(){
    if(clickedImage==""){alert("Capture photo first");return;}
    reports.push({img:clickedImage,lat:latitude,long:longitude});
    alert("Report Saved! Admin can now see it.");
    document.getElementById("capturedImage").style.display="none";
    clickedImage="";
}

// ADMIN
function openAdmin(){hideAll(); document.getElementById("adminLogin").style.display="block";}
function loginAdmin(){
    if(document.getElementById("adminPass").value==="abhishek@12345"){
        hideAll();
        document.getElementById("adminPanel").style.display="block";
        loadReports();
    } else alert("Wrong Password!");
}
function loadReports(){
    let list=document.getElementById("reportList");
    list.innerHTML="";
    if(reports.length==0){list.innerHTML="<p>No Reports Yet</p>"; return;}
    reports.forEach((r,i)=>{
        list.innerHTML+=`<div style='background:white;color:black;padding:10px;border-radius:8px;margin-bottom:12px;'>
        <b>Report #${i+1}</b><br>
        <img src="${r.img}" style="width:100%;border-radius:8px;margin-top:6px;">
        <p>📍 ${r.lat}, ${r.long}</p></div>`;
    });
}
function logoutAdmin(){backHome();}
function trackReport(){alert("Tracking system coming soon...");}
function openSupport(){hideAll();document.getElementById("supportPage").style.display="block";}

function hideAll(){
    document.getElementById("userPanel").style.display="none";
    document.getElementById("adminLogin").style.display="none";
    document.getElementById("adminPanel").style.display="none";
    document.getElementById("supportPage").style.display="none";
}
function backHome(){hideAll();document.getElementById("userPanel").style.display="block";}
