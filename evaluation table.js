function evalu() {
  let col = document.getElementById("col").value;
  let row = document.getElementById("row").value;
  let operation = document.getElementById("calc").value;
  let screen = document.getElementById("screen");

  // for (let c = 1; c <= col; c++) {
  //     document.getElementById("screen").innerHTML += `<p><br></p>`
  //    for (let r = 1; r <= row; r++) {
  //     let res;

  //     if (operation === "+") {
  //         res = c + r
  //     }
  //     else if (operation === "-") {
  //         res = c - r
  //     }
  //     else if (operation === "*") {
  //         res = c * r
  //     }
  //     else if (operation === "/") {
  //         res = c / r
  //     }
  //         document.getElementById("screen").innerHTML += `<p>${c} ${operation} ${r} = ${res}</p>`
  //    }
  // }

  let htmlTAble = `<table>`;
  for (let r = 1; r <= row; r++) {
    htmlTAble += `<tr>`;
    for (let c = 1; c <= col; c++) {
      let result = eval(`${c} ${operation} ${r}`);
      htmlTAble += `<td>${c} ${operation} ${r} = ${result}</td>`;
    }
    htmlTAble += `</tr>`;
  }
  htmlTAble += `</table>`;
  screen.innerHTML = htmlTAble;
  document.getElementById("col").value = "";
  document.getElementById("row").value = "";
}
