import "dotenv/config";
import AppError from "../../../utils/AppError.js";

const userController = {
  hello(req, res ,next ) {
    const user = null; // imagine DB result

    if (!user) {
        return next(new AppError("User not found", 404));
    }



    res.json({
        status: 'success',
        data: user
    });
  },
};

export default userController;
