const Listing = require("./models/listing");
const Review = require("./models/review");
const expressError = require("./utils/expressError");
const {listingSchema, reviewSchema} = require("./schema");
// const Listing = require("../models/listing");


module.exports.validateListing = (req, res, next) =>{
    let {error} = listingSchema.validate(req.body);
   
     if(error){
        let errMsg = error.details.map((el) => el.message).join(",");
        throw new expressError(400, errMsg);
    }else{
        next();
    }
};

module.exports.validateReview = (req, res, next) => {
    let { error } = reviewSchema.validate(req.body);

    if (error) {
        let errMsg = error.details.map((el) => el.message).join(",");
        throw new expressError(400, errMsg);
    } else {
        next();
    }
};

module.exports.isLoggedIn = (req, res, next) =>{
    // console.log(req.user);
    if(!req.isAuthenticated()){
        req.session.redirectUrl = req.originalUrl;
        req.flash("error", "You must be logged in to create listing!");
        return res.redirect("/login");
    }
    next();
};

module.exports.saveRedirectUrl = (req, res, next) =>{
    if(req.session.redirectUrl){
        res.locals.redirectUrl = req.session.redirectUrl;

    }
    next();
};

module.exports.isOwner = async(req, res, next) =>{
    let { id } = req.params;
    let listing = await Listing.findById(id);
    if(!listing){
        req.flash("error", "Listing you requested for does not exist.");
        return res.redirect("/listings");
    }
    if(!listing.owner._id.equals(res.locals.currUser._id)){
        req.flash("error", "You are not allowed to make changes.");
        return res.redirect(`/listings/${id}`);
    }
    next();
}

module.exports.isReviewAuthor = async(req, res, next) =>{
    let { id, reviewId } = req.params;
    let review= await Review.findById(reviewId);
    if(!review.createdBy._id.equals(res.locals.currUser._id)){
        req.flash("error", "You are not allowed to delete this review");
        return res.redirect(`/listings/${id}`);
    }
    next();
}