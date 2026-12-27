import fs from 'fs'
import PDFDocument from 'pdfkit'
import SVGtoPDF from 'svg-to-pdfkit'

export default class OutputPDF {

    constructor(cal, filename) {
        const svgCode = cal.svgCode
        var doc = new PDFDocument({
            size: [cal.paper.sizes.width*72, cal.paper.sizes.height*72],
            autoFirstPage: false,
            margins : { // by default, all are 72
                top:    0,
                bottom: 0,
                left:   0,
                right:  0
            }
        })

        PDFDocument.prototype.addSVG = function(svg, x, y, options) {
            return SVGtoPDF(this, svg, x, y, options), this;
        };
        doc.addPage()

        doc.addSVG(
            svgCode, 
            0, 
            0, 
            {
                assumePt: true
            })
        
        doc.font(cal.fonts.digitsFont.file).fontSize(8).fillColor('#C8C8C8').text(filename, 72, 18)
        
            var filename = filename
            var stream = fs.createWriteStream(filename)
            
            stream.on('finish', function() {
                console.log('Created file '+filename)
            })
            
            doc.pipe(stream)
            doc.end()
    }
}