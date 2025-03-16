import mongoose from "mongoose";  

const articleSchema = new mongoose.Schema({   
  backgroundImageUrl: {     
    type: String,     
    required: true,   
  },   
  heading: {     
    type: String,     
    required: true,   
  },   
  subHeading: {     
    type: String,     
    required: false,   
  },   
  author: {     
    type: String,     
    required: false,   
  },   
  authorInfo: {     
    type: String,     
    required: false,   
  },   
  authorBookImgUrl: {     
    type: String,     
    required: false,   
  },   
  htmlContent:{     
    type: String,     
    required: false,   
  },   
  content:{     
    type: String,     
    required: false,   
  },   
  category: {     
    type: String,     
    required: false,   
  }, 
  month: {
    type: Number,
    required: false,
  },
  year: {
    type: Number,
    required: false,
  },
  createdAt: {     
    type: Date,     
    default: Date.now,   
  },   
  updatedAt: {     
    type: Date,     
    default: Date.now,   
  },   
  views: {     
    type: Number,     
    default: 0,   
  }, 
});  

// Add index for article navigation
articleSchema.index({ createdAt: -1 });

// Text search index
articleSchema.index({
  author: 'text',
  heading: 'text',
  category: 'text',
  subHeading: 'text',
  content: 'text'
}, {
  weights: {
    author: 10,
    heading: 8,
    category: 8,
    subHeading: 5,
    content: 3
  },
  name: "ArticleSearchIndex"
});

<<<<<<< HEAD
// Add index for article navigation
articleSchema.index({ createdAt: -1 });

// Text search index
articleSchema.index(
  {
    author: "text",
    heading: "text",
    category: "text",
    subHeading: "text",
    content: "text",
  },
  {
    weights: {
      author: 10,
      heading: 8,
      category: 8,
      subHeading: 5,
      content: 3,
    },
    name: "ArticleSearchIndex",
  }
);

// Middleware to update the updatedAt timestamp before saving
articleSchema.pre("save", function (next) {
  this.updatedAt = new Date();
  next();
});
=======
// Middleware to update the updatedAt timestamp before saving 
articleSchema.pre("save", function (next) {   
  this.updatedAt = new Date();   
  next(); 
});  
>>>>>>> origin/april-ujjwal

const Article = mongoose.model("Article", articleSchema);  

export default Article;