import React, { Component } from "react";
import { nanoid } from "nanoid";

export default class ContactForm extends Component {
  state = {
    contacts: [
      { id: "id-1", name: "Rosie Simpson", number: "459-12-56" },
      { id: "id-2", name: "Hermione Kline", number: "443-89-12" },
      { id: "id-3", name: "Eden Clements", number: "645-17-79" },
      { id: "id-4", name: "Annie Copeland", number: "227-91-26" },
    ],
    name: "",
    number: "",
    filteredContacts: [
      { id: "id-1", name: "Rosie Simpson", number: "459-12-56" },
      { id: "id-2", name: "Hermione Kline", number: "443-89-12" },
      { id: "id-3", name: "Eden Clements", number: "645-17-79" },
      { id: "id-4", name: "Annie Copeland", number: "227-91-26" },
    ],
  };

  clickHandle = (event) => {
    event.preventDefault();
    const { contacts, name, number } = this.state;

    if (name.trim() === "" || name.length < 2 || number.length < 5) {
      return;
    }

     const isDuplicate = contacts.some(
      (contact) => contact.name.toLowerCase() === name.toLowerCase()
    );

    if (isDuplicate) {
      alert(`Контакт з ім'ям "${name}" вже існує у телефонній книзі!`);
      return;
    }

    const newContact = { id: nanoid(), name, number };

    const updatedContacts = [...contacts, newContact];

    this.setState({
      contacts: updatedContacts,
      filteredContacts: updatedContacts,
      name: "",
      number: "",
    });
  };

  inputHandle = (event) => {
    const { name, value } = event.target;
    this.setState({ [name]: value });
  };

  queryHandle = (event) => {
    const query = event.target.value.toLowerCase();
    const { contacts } = this.state;

    if (query === "") {
      this.setState({ filteredContacts: contacts });
      return;
    }

    const users = contacts.filter((contact) =>
      contact.name.toLowerCase().includes(query),
    );

    this.setState({ filteredContacts: users });
  };

  deleteContact = (id) => {
  const updatedContacts = this.state.contacts.filter(
    (contact) => contact.id !== id
  );
  this.setState({
    contacts: updatedContacts,
    filteredContacts: updatedContacts,
  });
};

  render() {
    const { name, number, filteredContacts } = this.state;

    return (
      <>
        <form onSubmit={this.clickHandle}>
          <input
            type="text"
            name="name"
            value={name}
            required
            onChange={this.inputHandle}
          />
          <input
            type="tel"
            name="number"
            value={number}
            required
            onChange={this.inputHandle}
          />
          <button type="submit">Add contact</button>
        </form>

        <p>Find contacts by name</p>
        <input
          type="text"
          name="queryInput"
          placeholder="Search..."
          onChange={this.queryHandle}
        />

        <h2>Contacts</h2>
        <ul>
          {filteredContacts.map((contact) => (
            <li key={contact.id}>
              <h2>{contact.name}</h2>
              <p>{contact.number}</p>
              <button onClick={() => this.deleteContact(contact.id)}>Delete</button>
            </li>
          ))}
        </ul>
      </>
    );
  }
}
