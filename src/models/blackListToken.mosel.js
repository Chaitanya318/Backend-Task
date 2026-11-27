import mongoose from "mongoose";

const blacklistTokenSchema = new mongoose.Schema({
    token: {type: String, unique: true}
});

const blacklistTokenModel = mongoose.model("blackListTokens", blacklistTokenSchema);

export default blacklistTokenModel;