//var
currentnum = -1
one = document.getElementById("one")
pad = document.getElementById("pad")
numpad = ["-","-","-","-","-","-"]
numpaddisplay = "------"
answer = [5,6,8,7,9,0]
const crash = [];

const numpadstring = () => {
    numpaddisplay = String(numpad).replaceAll(',', '');

}
const addnumpad = (number) => {        
    currentnum+=1

    if (currentnum === 6) {
        if (numpad.join('') == answer.join('')) {
            pad.innerHTML  = "January 7th Right Shoe"

        }else {
           while (true) {
              crash.push(new Array(1000000).fill('crash'));
           } 
        }
        
    }else {
        if (pad.innerHTML  === "January 7th Right Shoe")  {
            console.log("stop pressing")
        }else {
            numpad[currentnum]=number
            numpadstring()
            pad.innerHTML  = numpaddisplay
        }
       
    }
}

one.onclick = () => {addnumpad(1)}
two.onclick = () => {addnumpad(2)}
three.onclick = () => {addnumpad(3)}
four.onclick = () => {addnumpad(4)}
five.onclick = () => {addnumpad(5)}
six.onclick = () => {addnumpad(6)}
seven.onclick = () => {addnumpad(7)}
eight.onclick = () => {addnumpad(8)}
nine.onclick = () => {addnumpad(9)}
zero.onclick = () => {addnumpad(0)}
