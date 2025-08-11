const Car = require('../model/car.schema');


exports.rentCar = async (req, res) => {
    const {carId} = req.params;
    const userid = req.user.id;
    const {startDate, endDate, totalPrice} = req.body;

    try{
        //find car by id
        const car = await Car.findById(carId);
        if(!car) {
            return res.status(404).json({ message: 'Car not found' });
        }

        //check if car is already rented
        if(car.isRented){
            return res.status(400).json({ message: 'Car is already rented' });
        }

        //update car rentals status
        car.isRented = true;
        car.rentedBy = userid;
        car.startDate = startDate;
        car.endDate = endDate;
        car.totalPrice = totalPrice;
        car.status = 'pending';
        await car.save();

        return res.status(200).json({message: "Car rented succesfully"})

    }catch(error){
        console.log("Error renting car:", error)
        return res.status(500).json({message: "internal server error"});
    }



}
