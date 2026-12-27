// All colours are plain RGB: the PDF is printed through the printer driver (Epson P700), which does its own colour management.
// The CMYK values are where each colour came from; the greys are neutral (R = G = B) so they print without a cast.
// "Classic" below is the classic layout (svgCalendar.js); the planners (svgPlanner.js) reuse the same names.
export default class MyColors {
    // usign american spelling for "colour" and "grey" only because that's how it's spelled in javascript and css
    constructor() {
        // magenta (aka pink), CMYK 0/100/0/0 as Adobe displays it
        // Classic: the line under each week
        this.magenta = 'rgb(237, 0, 140)'
        // black
        // Classic: the crop marks
        this.black = 'rgb(0, 0, 0)'
        // white
        // Classic: the page background
        this.white = 'rgb(255, 255, 255)'
        // dark gray aka charcoal (fake aqua), K 75
        // Classic: the day numbers
        this.darkgray = 'rgb(100, 100, 100)'
        // gray, K 50
        // Classic: the week numbers
        this.gray = 'rgb(148, 148, 148)'
        // light gray, K 25
        // Classic: the lines between the days, the weekday names, the month name, the fold marks
        this.lightgray = 'rgb(200, 200, 200)'
        // very light gray (fake aliceblue), K 3
        // Classic: the weekend columns
        this.verylightgray = 'rgb(247, 247, 247)'
        // stripe gray: a stripe over a weekend column, a step darker than very light gray, K 7
        // Classic: not used (planners only)
        this.stripegray = 'rgb(237, 237, 237)'
        // pale gray: between very light and light, still visible over the weekend shading, K 15
        // Classic: not used (planners only)
        this.palegray = 'rgb(217, 217, 217)'
    }
}
