import connection from "../db.js";

// GESTIONE INDEX
const index = (req, res) => {
  const query = `SELECT * FROM posts`;
  connection.query(query, (err, results) => {
    if (err) return console.log(err);

    res.json(results);
  });
};

// GESTIONE SHOW
const show = (req, res) => {
  const { id } = req.params;

  const query = `SELECT * 
  FROM posts 
  WHERE id = ?`;
  

  connection.query(query, [id], (err, results) => {
    const post = results[0];
    console.log(post)

    if (err) return console.log(err)

    if (results.length === 0) {
      res.status(404);
      return res.json({
        message: "post non trovato",
      });
    }

    // query per tags del post
    
    const tagsQuery = `
    SELECT tags.*
    FROM tags
    INNER JOIN post_tag
    ON tags.id = post_tag.post_id
    INNER JOIN posts
    ON post_tag.post_id = posts.id
    WHERE posts.id = ?`;

    connection.query(tagsQuery, [id], (err, tags) => {
        if (err) return console.log(err);
        
        const respData = {
            id: post.id,
            title: post.title,
            content: post.content,
            image: post.image,
            tags: tags
        }
        res.json(respData);
    })
  });
};

// GESTIONE DESTROY
const destroy = (req, res) => {
  const { id } = req.params;
  const query = `
    DELETE
    FROM posts
    WHERE id = ?`;

  connection.query(query, [id], (err) => {
    if (err) {
      console.log(err);
    }
    res.sendStatus(204);
  });
};

const controller = { index, show, destroy };

export default controller;
