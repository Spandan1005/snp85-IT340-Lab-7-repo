const express = require('express');
const router = express.Router();
const Post = require('../models/post.model');

router.get('/posts', async (req, res) => {
  try {
    const posts = await Post.find(); // Find all posts
    res.json(posts); // Send them back as JSON
  } catch (err) {
    res.status(500).json({ message: 'Error retrieving posts', error: err });
  }
});

router.post('/posts', async (req, res) => {
 router.post('/posts', async (req, res) => {
 
  const post = new Post({
    title: req.body.title,
    content: req.body.content
  });Post({
    title: req.body.title,
    content: req.body.content
  });

try {
    const newPost = await post.save(); // Save it to the database
    res.status(201).json(newPost); // Send back the new post with a 201 (Created) status
  } catch (err) {
    res.status(400).json({ message: 'Error creating post', error: err }); // 400 = Bad Request
  }
});

module.exports = router; // Export the router
