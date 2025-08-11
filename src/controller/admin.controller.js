const Car = require("../model/car.schema")
const User = require("../model/user.schema"); 


const addCar = async (req, res) => {
    const { make, model, year, price, color, description } = req.body;
    const id = req.user.id;

    //validate input
    if (!make || !model || !year || !price || !color || !description) {
        return res.status(400).json({ message: "All fields are required" });
    }
    try {
        //check if user is admin
        const user = await User.findById(id);
        if (!user || !user.isAdmin) {
            return res.status(403).json({ message: "Access denied: Admins only" });
        }

        //create new car
        const newCar = new Car({
            make,
            model,
            year,
            price,
            color,
            description,
        });

        await newCar.save();
        return res.status(201).json({ message: "Car added successfully", car: newCar });
    } catch (error) {
        console.error("Error adding car:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

    //Edit A Car
    const editCar = async (req, res) => {
    const { carId } = req.params;
    const id = req.user.id;
    const { make, model, year, price, color, description } = req.body;

    try{
        const user = await User.findById(id);
        if (!user || !user.isAdmin) {
            return res.status(403).json({ message: "Access denied: Admins only" });
        }

        //find car by id
        const car = await Car.findById(carId);
        if(!car){
            return res.status(400).json({message: "Car not found"})
        }

        //update car details 
        car.make = make || car.make;
        car.model = model || car.model;
        car.year = year || car.year;
        car.price = price || car.price;
        car.color = color || car.color;
        car.description = description || car.description;
        await car.save();
        return res.status(200).json({message: "Car updated successfully", car: car});


    }catch(error){
        console.log("Error updating", error);
        return res.status(500).json({message: 'Internal Server Error'})
    }
}

    //delete car
    const deleteCars = async (req, res) => {
  const { carId } = req.params;
  const id = req.user.id;

  try {
    const user = await User.findById(id);
    if (!user || user.isAdmin) {
      return res.status(403).json({ message: "Only admins can delete cars" });
    }
    const car = await Car.findByIdAndDelete(carId);
    if (!car) {
      return res.status(404).json({ message: "Car not found" });
    }
    return res.status(200).json({ message: "Car Deleted Successfully", deleteCar: car });
  } catch (error) {
    console.error("Error deleting car:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

    //get all cars
    const getAllCars = async(req,res)=>{
        try{
            const cars = await Car.find();
            if(cars.length === 0){
                return res.status(404).json({message: "No cars found"});
            }
            return res.status(200).json({message: "Cars fetched successfully", cars: cars});
        }catch(error){
            console.log("Error fetching cars", error);
            return res.status(500).json({message: 'Internal Server Error'});
        }
    }

    //search cars by make
    const searchCars = async (req, res) => {
        const { make } = req.query;
        try{
            const cars = await Car.find({ make: new RegExp(make, 'i') });
            if (cars.length === 0) {
                return res.status(404).json({ message: "No cars found for the given make" });
            }
            return res.status(200).json({ message: "Cars fetched successfully", cars: cars });
        }catch(error) {
            console.error("Error searching cars:", error);
            return res.status(500).json({ message: "Internal server error" });
        }

    };

module.exports = {
    addCar,
    editCar,
    deleteCars,
    getAllCars,
    searchCars
};