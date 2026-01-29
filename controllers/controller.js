import connection from "../db.js";

const index = (req, res) => {
    res.json("index")
}

const show = (req, res) => {
    res.json("show")
}

const destroy = (req, res) => {
    res.json("destroy")
}

const controller = { index, show, destroy };

export default controller;
