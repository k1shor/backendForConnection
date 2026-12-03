exports.hello = (request, response) => {
    response.send({message: 'Hello World'})
}

exports.status = (req, res) => {
    res.send({STATUS: "SERVER IS RUNNING SUCCESSFULLY"})
}