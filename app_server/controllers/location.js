const homelist = (req, res) => {
 res.render('index', { title: 'D.SRINIVAS_MY_PROJECT_IS_CHATBOT' });
};
const locationInfo = (req, res) => {
 res.render('index', { title: 'AIML-E' });
};
const addReview = (req, res) => {
 res.render('index', { title: 'GOOD BOY' });
};
module.exports = {
 homelist,
 locationInfo,
 addReview
};