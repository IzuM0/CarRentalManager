const moongose = require('mongoose')

const carSchema = new moongose.Schema({
    model : {
        type: String,
        required: true
    },
    year :{
        type: Number,
        required: true
    },
    price :{
        type: Number,
        required: true
    },
    isAvailable : {
        type: Boolean,
        default: true
    },
    color : {
        type: String,
        required: true
    },
    description :{
        type: String,
        required: true
    },
    startDate : {
        type: Date,
        trim: true,
    },
    endDate : {
        type: Date,
        trim: true,
    },  
    status: {
        type: String,
        enum: ['pending', 'approved', 'rejected', 'not-rented'],
        default: 'not-rented'
    },
    rentedBy: {
        type: moongose.Schema.Types.ObjectId,
        ref: 'User',
        default: null
    },
    isRented: {
        type: String,
        trim: false
    },
},
{   timestamps: true,
    versionKey: false
}
)

const Car = mongoose.model('Car',carSchema);
module.exports = Car;