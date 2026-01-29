import connection from "../db.js";

const index = (req, res) => {
    const query = `SELECT * FROM posts`
    connection.query(query, (err, results) => {
        res.json(results)
    })
    
}

const show = (req, res) => {
    res.json("show")
}

const destroy = (req, res) => {
    res.json("destroy")
}

const controller = { index, show, destroy };

export default controller;
