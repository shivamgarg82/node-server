const passport = require('passport')
const LocalStrategy = require("passport-local").Strategy;
const menu = require('./models/menu')

passport.use(
  new LocalStrategy(async (Username, password, done) => {
    try {
      console.log("received ceredential:", Username, password);
      const user = await menu.findOne({ username: Username });
      if (!user) {
        return done(null, false, { message: "Incorrect username." });
      }
      const isPasswordMatch = user.password === password ? true : false;
      if (isPasswordMatch) {
        return done(null, user);
      } else {
        return done(null, false, { message: "Incorrect Password." });
      }
    } catch (err) {
      return done(err);
    }
  }),
);

module.exports = passport