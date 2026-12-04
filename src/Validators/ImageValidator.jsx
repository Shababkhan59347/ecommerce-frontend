export default function ImageValidator(e) {
    let files = Array.from(e.target.files)
    if (files.length == 1) {
        let pic = files[0]
        if (!(pic.type === "image/jpg" || pic.type === "image/png" || pic.type === "image/jpeg" || pic.type === "image/gif"))
            return " Invalid pic format"
        else if (pic.size > 1048576)
            return "pic is to heavy"


        else
            return ""
    }

    else {
        let errorMassage = []
        Array.from(e.target.files).forEach((pic,index) => {
            if (!(pic.type === "image/jpg" ||
                 pic.type === "image/png" ||
                 pic.type === "image/jpeg" || 
                 pic.type === "image/gif"))

                errorMassage.push( `Invalid pic ${index+1}format, please upload an image  of type .jpg ,.jpeg,.png,.gif.`)
            else if (pic.size > 1048576)
                errorMassage.push(`${index+1}pic is to heavy,please upload an image upto  1 MB.`)


// else            
//                 return errorMassage.length?errorMassage: ""
        })
        console.log(errorMassage)
        return errorMassage.length?errorMassage.join(): ""
    }
}
