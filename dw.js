btndw.onmouseover=()=>{if(!ssi)btndw.firstChild.src="download_white.svg"};btndw.onmouseout=()=>{btndw.firstChild.src="download.svg"};btndw.onclick=()=>{
  var a = document.createElement("a");
  
  a.href = cn.toDataURL("image/png");
  a.download = "Wzór.png";
  
  document.body.appendChild(a); 
  a.click();
  document.body.removeChild(a);
}
