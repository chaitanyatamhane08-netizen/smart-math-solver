
const size = document.getElementById("size");
const operation = document.getElementById("operation");

function createMatrices() {
    let n = Number(size.value);

    ["A", "B"].forEach(name => {
        let box = document.getElementById("matrix" + name);
        box.innerHTML = "";
        box.style.gridTemplateColumns =
            `repeat(${n}, 65px)`;

        for (let i = 0; i < n * n; i++) {
            let input = document.createElement("input");
            input.type = "number";
            input.id = name + i;
            input.value = 0;
            box.appendChild(input);
        }
    });
}

function getMatrix(name) {
    let n = Number(size.value);

    return Array.from({length:n}, (_,r) =>
        Array.from({length:n}, (_,c) =>
            Number(document.getElementById(
                name + (r*n+c)).value)
        )
    );
}

function determinant(m) {
    let n = m.length;

    if(n === 1) return m[0][0];

    if(n === 2)
        return m[0][0]*m[1][1] -
               m[0][1]*m[1][0];

    let d = 0;

    for(let c=0;c<n;c++) {
        let minor = m.slice(1).map(row =>
            row.filter((_,j)=>j!==c)
        );

        d += (-1)**c * m[0][c] *
             determinant(minor);
    }

    return d;
}

function inverse(m) {
    let n = m.length;
    let d = determinant(m);

    if(Math.abs(d)<1e-10)
        throw Error("Inverse does not exist.");

    let cof = [];

    for(let r=0;r<n;r++) {
        let row = [];

        for(let c=0;c<n;c++) {
            let minor = m.filter((_,i)=>i!==r)
                .map(x=>x.filter((_,j)=>j!==c));

            row.push((-1)**(r+c) *
                (n===1 ? 1 : determinant(minor)));
        }

        cof.push(row);
    }

    return cof[0].map((_,c)=>
        cof.map(row=>row[c]/d)
    );
}

function multiply(a,b) {
    return a.map(row =>
        b[0].map((_,j) =>
            row.reduce((sum,v,k)=>
                sum+v*b[k][j],0)
        )
    );
}

function display(m) {
    if(typeof m === "number")
        return Number(m.toFixed(5));

    return "<table>" +
        m.map(row =>
            "<tr>" + row.map(v =>
                "<td>"+Number(v.toFixed(5))+"</td>"
            ).join("") + "</tr>"
        ).join("") + "</table>";
}

function calculate() {
    try {
        let A = getMatrix("A");
        let B = getMatrix("B");
        let op = operation.value;
        let result;

        if(op==="add") {
            result=A.map((r,i)=>
                r.map((v,j)=>v+B[i][j]));
        }

        else if(op==="sub") {
            result=A.map((r,i)=>
                r.map((v,j)=>v-B[i][j]));
        }

        else if(op==="mul") {
            result=multiply(A,B);
        }

        else if(op==="det") {
            result=determinant(A);
        }

        else if(op==="inv") {
            result=inverse(A);
        }

        else if(op==="solve") {
            let rhs=B.map(row=>[row[0]]);
            result=multiply(inverse(A),rhs);
        }

        document.getElementById("result").innerHTML =
            display(result);

    } catch(error) {
        document.getElementById("result").textContent =
            "Error: " + error.message;
    }
}

function loadSample() {
    createMatrices();

    let n=Number(size.value);

    let A=n===2 ? [2,1,1,3] :
        [2,1,1,1,3,2,1,0,2];

    let B=n===2 ? [5,2,4,7] :
        [4,1,2,3,5,1,2,1,3];

    A.forEach((v,i)=>
        document.getElementById("A"+i).value=v);

    B.forEach((v,i)=>
        document.getElementById("B"+i).value=v);
}

size.addEventListener("change",createMatrices);

createMatrices();
