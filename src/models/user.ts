import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    minlength: [2, 'Минимальная длинна 2 символа'],
  },
  profilePic: {
    type: String,
  },
  location: {
    type: String,
  },
  favBirdQuote: {
    type: String,
  },
  parrotsOwned: [
    {
      name: {
        type: String,
      },
      favoriteToys: {
        type: Array,
      },
    },
  ],
}, {
  versionKey: false,
});

export default mongoose.model('user', userSchema);
