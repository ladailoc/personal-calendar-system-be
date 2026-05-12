// config/passport.js
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import { Strategy as FacebookStrategy } from "passport-facebook";
import User from "../models/user.model.js";
import Reminder from "../models/reminder.model.js";
import {
  GOOGLE_CLIENT_ID,
  GOOGLE_CLIENT_SECRET,
  GOOGLE_CALLBACK_URL,
  FB_APP_ID,
  FB_APP_SECRET,
  FB_CALLBACK_URL,
} from "../utils/constants.js";

export default (passport) => {
  // GOOGLE STRATEGY
  passport.use(
    new GoogleStrategy(
      {
        clientID: GOOGLE_CLIENT_ID,
        clientSecret: GOOGLE_CLIENT_SECRET,
        callbackURL: GOOGLE_CALLBACK_URL,
      },
      async (accessToken, refreshToken, profile, done) => {
        const email = profile.emails[0].value;
        const name = profile.displayName;

        let user = await User.findOne({ email });

        if (user) {
          if (!user.googleId) user.googleId = profile.id;
          user.verified = true;
          await user.save();
        } else {
          user = await User.create({
            email,
            username: name,
            displayName: name,
            avtUrl: profile.photos[0].value,
            googleId: profile.id,
            verified: true,
          });
        }

        // Tạo reminder mặc định nếu chưa có
        const reminder = await Reminder.findOne({ user_id: user._id });
        if (!reminder) {
          await Reminder.create({
            user_id: user._id,
            remind_at: new Date(),
            timeRemind: 10,
            timeBrief: "08:00",
            brief: true,
            notifi: true,
          });
        }

        return done(null, user);
      }
    )
  );

  // FACEBOOK STRATEGY
  passport.use(
    new FacebookStrategy(
      {
        clientID: FB_APP_ID,
        clientSecret: FB_APP_SECRET,
        callbackURL: FB_CALLBACK_URL,
        profileFields: ["id", "emails", "name", "displayName"],
      },
      async (accessToken, refreshToken, profile, done) => {
        const email = profile.emails[0].value;
        const name = profile.displayName;

        let user = await User.findOne({ email });

        if (user) {
          if (!user.facebookId) user.facebookId = profile.id;
          user.verified = true;
          await user.save();
        } else {
          user = await User.create({
            email,
            username: name,
            displayName: name,
            avtUrl: `https://graph.facebook.com/${profile.id}/picture?type=large`,
            avtId: profile.id,
            facebookId: profile.id,
            verified: true,
          });
        }

        // Tạo reminder mặc định nếu chưa có
        const reminder = await Reminder.findOne({ user_id: user._id });
        if (!reminder) {
          await Reminder.create({
            user_id: user._id,
            remind_at: new Date(),
            timeRemind: 10,
            timeBrief: "08:00",
            brief: true,
            notifi: true,
          });
        }

        return done(null, user);
      }
    )
  );

  passport.serializeUser((user, done) => {
    done(null, user.id);
  });

  passport.deserializeUser(async (id, done) => {
    const user = await User.findById(id);
    done(null, user);
  });
};
