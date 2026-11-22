
// generate a DOM div with a svg hexagon on it :
//
// params : (
//     size: {
//         width: int,
//         height: int,
//         border: int,       // padding (range without draw).
//         fill: int,         // color into.
//         stroke: int,       // color line.
//         strokeWidth: int,  // width of line.
//         rotate: int,       // rotate angle (from center).
//         events: list[{     // event on geometry.
//             type: str,
//             func: function,
//         }],
//     }
// ) 
// return : HTMLDom(div).  // a div who contains the svg exagone.
// <div>
//   <svg>
//     <poligeon path="*hexagon*">
function generateHexagone(params=null){

    // check size param.
    if(params === null){
        params = {};
    }
    if(params.width === undefined){
        params.width = 300
    }
    if(params.height === undefined){
        params.height = 300
    }
    if(params.border === undefined){
        params.border = 10
    }
    
    // geometry of the svg to render.
    //const lengthHex = (params.width-params.border) / Math.sqrt(3);  // length of a side of hexagone.
    const geometry = [
        {x: 0, y: 0.5},
        {x: 0.25, y: 0.933013},
        {x: 0.75, y: 0.933013},
        {x: 1, y: 0.5},
        {x: 0.75, y: 0.066987},
        {x: 0.25, y: 0.066987}
    ];
    //const geometry = [
    //    {x: 0.5, y:0    },	
    //    {x: 1,   y:0.25 },	
    //    {x: 1,   y:0.75 },	
    //    {x: 0.5, y:1    },	
    //    {x: 0,   y:0.75 },	
    //    {x: 0,   y:0.25 }
    //];
    
    // create svg.
    let svg = document.createElement('svg');
    svg.setAttribute('width', params.width +'px');
    svg.setAttribute('height', params.height + 'px');
    
    // generate the geometry (str) for the svg.
    let strGemoetryVertex = '';
    let lerp = (a, b, i) => a * (1-i) + b * i ;  // lerp.
    geometry.forEach((vertexPos) => {
        let x = lerp(params.border, params.width-params.border, vertexPos.x);
        let y = lerp(params.border, params.height-params.border, vertexPos.y);
        strGemoetryVertex += (
            (strGemoetryVertex.length === 0? '': ' ') +
            x + ',' + y
        );
    });

    // set the geometry to the svg.
    let polygon = svg.appendChild(document.createElement('polygon'));
    polygon.setAttribute('points', strGemoetryVertex);
    polygon.style.fill = params.fill || 'lightBlue';
    polygon.style.stroke = params.stroke || 'blue';
    polygon.style.strokeWidth = params.strokeWidth || '3';

    // other parameters.
    if(params.rotate !== undefined){
        svg.style.transformOrigin = '50% 50%';
        svg.style.transform = `rotate(${params.rotate}deg)`;
    }

    // apply on a div (svg need to render with innerHTML).
    let div = document.createElement('div');
    div.setAttribute('hex', 'true');
    div.setAttribute('pos-x', '-1');
    div.setAttribute('pos-y', '-1');
    div.setAttribute('pos-z', '-1');
    div.innerHTML = svg.outerHTML;

    // other parameters.
    polygon = div.querySelector('svg > polygon');
    if(params.events !== undefined){
        params.events.forEach((event) => {
            polygon.addEventListener(event.type, event.func);
        });
    }

    return div;
}


// ------------------------>


function getSvg(hexDiv){
    return hexDiv.querySelector('svg');
}
function getPolygon(hexDiv){
    return hexDiv.querySelector('polygon');
}

function setColors(hexDiv, fill=null, stroke=null){
    if(fill !== null)
        getPolygon(hexDiv).style.fill = fill;
    if(stroke !== null)
        getPolygon(hexDiv).style.stroke = stroke;
}
function setScale(hexDiv, scale=1){
    getSvg(hexDiv).style.transform = `scale(${scale}, ${scale})`;
}

function getPos3XHex(hexDiv){ return Number(hexDiv.getAttribute('pos-x')); }
function getPos3YHex(hexDiv){ return Number(hexDiv.getAttribute('pos-y')); }
function getPos3ZHex(hexDiv){ return Number(hexDiv.getAttribute('pos-z')); }
function getPos3Hex(hexDiv){
    return {
        x: getPos3XHex(hexDiv),
        y: getPos3YHex(hexDiv),
        z: getPos3ZHex(hexDiv)
    };
}

function getAllCels(){
    return document.querySelectorAll('div[hex]');
}
function getCelAdjacent(hexPos){
    console.log(hexPos)
    console.log([
        `div[hex][pos-x="${(hexPos.x)}"][pos-y="${(hexPos.y-1)}"][pos-z="${(hexPos.z)}"]`,
        `div[hex][pos-x="${(hexPos.x)}"][pos-y="${(hexPos.y)}"][pos-z="${(hexPos.z-1)}"]`,
        `div[hex][pos-x="${(hexPos.x+1)}"][pos-y="${(hexPos.y)}"][pos-z="${(hexPos.z)}"]`,
        `div[hex][pos-x="${(hexPos.x)}"][pos-y="${(hexPos.y+1)}"][pos-z="${(hexPos.z)}"]`,
        `div[hex][pos-x="${(hexPos.x)}"][pos-y="${(hexPos.y)}"][pos-z="${(hexPos.z+1)}"]`,
        `div[hex][pos-x="${(hexPos.x-1)}"][pos-y="${(hexPos.y)}"][pos-z="${(hexPos.z)}"]`
    ])
    return [
        document.querySelector(`div[hex][pos-x="${(hexPos.x)}"][pos-y="${(hexPos.y-1)}"][pos-z="${(hexPos.z)}"]`),
        document.querySelector(`div[hex][pos-x="${(hexPos.x)}"][pos-y="${(hexPos.y)}"][pos-z="${(hexPos.z-1)}"]`),
        document.querySelector(`div[hex][pos-x="${(hexPos.x+1)}"][pos-y="${(hexPos.y)}"][pos-z="${(hexPos.z)}"]`),
        document.querySelector(`div[hex][pos-x="${(hexPos.x)}"][pos-y="${(hexPos.y+1)}"][pos-z="${(hexPos.z)}"]`),
        document.querySelector(`div[hex][pos-x="${(hexPos.x)}"][pos-y="${(hexPos.y)}"][pos-z="${(hexPos.z+1)}"]`),
        document.querySelector(`div[hex][pos-x="${(hexPos.x-1)}"][pos-y="${(hexPos.y)}"][pos-z="${(hexPos.z)}"]`)
    ].filter((e) => e !== null);
}