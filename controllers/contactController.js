
const asyncHandler = require('express-async-handler');
const Contact = require('../models/contactModel');
//@desc get all contacts
//@route GET /api/contacts
//@access private
const getContacts = asyncHandler(async (req, res) => {
    const contacts = await Contact.find({user_id: req.user.id});
    res.status(200).json(contacts);
});

//@desc create new contacts
//@route POST /api/contacts
//@access private

const createContacts = asyncHandler(async(req, res) => {
    console.log("Data received is ",req.body);
    const {name, email, phone} = req.body;
    if(!name || !email || !phone){
        res.status(400);
        throw new Error("All fields are mandatory");
    }
    const contact = await Contact.create({
        name,
        email,
        phone,
        user_id: req.user.id
    });
    res.status(201).json(contact);

});

//@desc get a contact
//@route GET /api/contacts/:id
//@access private

const getContact = asyncHandler(async (req, res) => {
    const contact = await Contact.findById(req.params.id);
    if(!contact){
        res.status(404);
        throw new Error("Contact not found");
    }
    res.status(202).json(contact);
});

//@desc update a contact
//@route PUT /api/contacts/:id
//@access private

const updateContacts = asyncHandler(async (req, res) => {
    const contact = await Contact.findById(req.params.id);
    if(!contact){
        res.status(404);
        throw Error("Contact not found.");
    }
    if(contact.user_id.toString() !== req.user.id){
        res.status(403);
        throw new Error("User don't have permission to update other user's contact");
    }
    const updateContact = await Contact.findByIdAndUpdate(
        req.params.id,
        req.body,
        {new : true}//tells mongoose to return the updated data instead of the old one
    );
    res.status(200).json(updateContact);
});

//@desc Delete a contact
//@route DELETE /api/contacts/:id
//@access private

const deleteContacts = asyncHandler(async (req, res) => {
    const contact = await Contact.findById(req.params.id);
    if(!contact){
        res.status(404);
        throw Error("Contact not found.");
    }
    if(contact.user_id.toString() != req.user.id){
        res.status(403);
        throw new Error("You do not have permission to delete other user's contacts")
    }
    await Contact.deleteOne();
    res.status(200).json(contact);
});



module.exports = {getContacts, createContacts, getContact, updateContacts, deleteContacts};