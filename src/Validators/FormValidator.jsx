import PasswordValidator from "password-validator"// install from npm password validator
var schema = new PasswordValidator()
schema
    .is().min(3)                                    // Minimum length 8
    .is().max(100)                                  // Maximum length 100
    .has().uppercase(1)                              // Must have 1 uppercase letters
    .has().lowercase(1)                              // Must have 1 lowercase letters
    .has().digits(1)                                   // Must have at least 1 digits
    .has().symbols(1)                               // Must have at least 1 symbols
    .has().not().spaces()                           // Should not have spaces
    .is().not().oneOf(['Passw0rd', 'Password123']); // Blacklist these values


export default function formValidator(e) {
    let { name, value } = e.target
    switch (name) {
        case "name":
        case "username":
        case "icon":

        case "pin":
         case "city":
      case "state":
            if (!value || value.length === 0)
                return name + "field is mandatory"
            else if (value.length < 3 || value.lenght > 100)
                return name + " field length must be 3-100 character"
            else
                return ""


        case "email":
            if (!value || value.length === 0)
                return name + "field is mandatory"
            else if (value.length < 3 || value.lenght > 100)
                return name + " field length must be 3-100 character"
            else
                return ""

        case "phone":
            if (!value || value.length === 0)
                return name + "field is mandatory"
            else if (value.length !== 10)
                return name + " field length must be 10 digits"
            else if (
                !(value.startsWith("6") ||
                    value.startsWith("7") ||
                    value.startsWith("8") ||
                    value.startsWith("9"))
            )
                return "invalid phone number"
            else
                return ""
        case "password":
            if (!value || value.length === 0)
                return name + " field is mandatory";

            else if (!schema.validate(value))
                return schema.validate(value, { details: true })
                    .map(x => x.message).join(". ");

            else
                return "";



        case "qustion":
        case "answer":
        case "massage":
        case "address":
            if (!value || value.length === 0)
                return name + "field is mandatory"
            else if (value.length < 3 || value.lenght > 100)
                return name + " field is mandatory"
            else
                return ""
        case "basePrice":
            if (!value || value.length === 0)
                return name + "field is mandatory"
            else if (parseInt(value) < 1)
                return "Base price Must be a value Grater Than 0"
            else
                return ""

        case "discount":
            if (!value || value.length === 0)
                return name + "field is mandatory"
            else if (parseInt(value) < 0 || parseInt(value) > 100)
                return "Discount Must Be within 0-100"
            else
                return ""

        case "stockQuantity":
            if (!value || value.length === 0)
                return name + "field is mandatory"
            else if (parseInt(value) < 0)
                return "Stock quantity Must be a Value Greater Than or Equal to 0"
            else
                return ""
        default:
            return ""
    }
}