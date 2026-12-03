const CategoryModel = require('../models/CategoryModel')

// create category
exports.createCategory = async (req, res) => {
    try{
        const categoryToAdd = await CategoryModel.create({
            category_name: req.body.category_name
        })
    
        if (!categoryToAdd) {
            return res.status(400).json({ error: "Something went wrong" })
        }
        res.send(categoryToAdd)
    }
    catch(error){
        res.status(500).json({error: error.errmsg})
    }
}
// exports.createCategory = (req, res) => {
//     CategoryModel.create({
//         category_name: req.body.category_name
//     })
//     .then((categoryToAdd)=>{
//         if(!categoryToAdd){
//             res.send({ error: "Something went wrong" })
//         }
//         else{
//             res.send(categoryToAdd)
//         }
//     })
//     .catch(()=>{
//         res.send({ error: "SOMETHING WENT WRONG" })
//     })

// }