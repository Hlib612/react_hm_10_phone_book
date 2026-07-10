import React, { Component } from "react";
import { nanoid } from "nanoid";

export default class ContactForm extends Component {
  state = {
    contacts: [],
    name: "",
    number: "",
    filteredContacts: [],
  };

  componentDidMount() {
    // Зчитування контактів з localStorage при завантаженні
    const savedContacts = localStorage.getItem("contacts");
    if (savedContacts) {
      const parsedContacts = JSON.parse(savedContacts);
      this.setState({
        contacts: parsedContacts,
        filteredContacts: parsedContacts,
      });
    }
  }

  componentDidUpdate(prevProps, prevState) {
    // Збереження контактів у localStorage при зміні списку
    if (prevState.contacts !== this.state.contacts) {
      localStorage.setItem("contacts", JSON.stringify(this.state.contacts));
    }
  }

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
      contact.name.toLowerCase().includes(query)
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
              <button onClick={() => this.deleteContact(contact.id)}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      </>
    );
  }
}