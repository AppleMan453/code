//var
currentnum = 0
one = document.getElementById("one")
pad = document.getElementById("pad")
numpad = ["-","-","-","-","-","-"]
numpaddisplay = "------"
const crash = [];

const numpadstring = () => {
    numpaddisplay = String(numpad).replaceAll(',', '');

}
const addnumpad = (number) => {
    if (currentnum === 6) {
        if (numpad==[5,6,8,7,9,0]) {
            numpad = "correct"
            pad.innerHTML  = numpad

        }else {
           while (true) {
              crash.push(new Array(1000000).fill('crash'));
           } 
        }
        
    }else {
        numpad[currentnum]=number
        numpadstring()
        pad.innerHTML  = numpaddisplay
        currentnum+=1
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