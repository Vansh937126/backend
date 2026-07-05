import mongoose from 'mongoose';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import e from 'express';
const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim:true,
    index:true
  },
  email: {
    type: String,//cloudinary url
    required: true,
    unique: true,
    trim:true
  },
  fullName: {
    type: String,
    required: true,
    trim:true
  },
  avatar: {
    type: String,//cloudinary url
    default: null,
  },
  coverImage: {
    type: String,//cloudinary url
    default: null,
  },
  password: {
    type: String,
    required: true,
  }, 
  watchHistory: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'video',
  }],
  refreshToken: {
    type: String,
  },
}, { timestamps: true });
// Pre-save hook to hash the password before saving the user document
userSchema.pre("save", async function(next){
    if(this.isModified("password")) {
        this.password = await bcrypt.hash(this.password, 10);
    }
})
// Method to compare the provided password with the hashed password in the database
userSchema.methods.comparePassword = async function(password) {
    return await bcrypt.compare(password, this.password);
}
// Method to generate access token and refresh token for the user
userSchema.methods.generateAccessToken = function() {
    const accessToken = jwt.sign(
        //payload
        { userId: this._id,
            username: this.username,
            email: this.email,
            fullName: this.fullName,
         },
        process.env.ACCESS_TOKEN_SECRET,
        { expiresIn: process.env.ACCESS_TOKEN_EXPIRY }
    );
    return accessToken;
}
userSchema.methods.generateRefreshToken = function() {
    const refreshToken = jwt.sign(
        //payload
        { userId: this._id
         },
        process.env.REFRESH_TOKEN_SECRET,
        { expiresIn: process.env.REFRESH_TOKEN_EXPIRY }
    );
    return refreshToken;
}
const User = mongoose.model('User', userSchema);

export default User;