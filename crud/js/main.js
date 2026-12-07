var fullNameInput = document.getElementById("fullName");
var phoneNumberInput = document.getElementById("phoneNumber");
var emailAddressInput = document.getElementById("emailAddress");
var addressInput = document.getElementById("address");
var groupInput = document.getElementById("group");
var notesInput = document.getElementById("notes");
var isFavoriteInput = document.getElementById("isFavorite");
var isEmergencyInput = document.getElementById("isEmergency");
var photoInput = document.getElementById("photoInput");

var searchInput = document.getElementById("searchInput");
var rowData = document.getElementById("rowData");
var favoritesList = document.getElementById("favoritesList");
var emergencyList = document.getElementById("emergencyList");

var totalContacts = document.getElementById("totalContacts");
var favoritesCount = document.getElementById("favoritesCount");
var emergencyCount = document.getElementById("emergencyCount");
var contactsCount = document.getElementById("contactsCount");

var saveContactBtn = document.getElementById("saveContactBtn");
var updateContactBtn = document.getElementById("updateContactBtn");
var modalTitle = document.getElementById("addContactModalLabel");
var contactModal = new bootstrap.Modal(document.getElementById("addContactModal"));


var contactList = [];
var currentIndex = 0;

if (localStorage.getItem("contactContainer") != null) {
  contactList = JSON.parse(localStorage.getItem("contactContainer"));
  displayContacts();
}


function addContact() {
  if (validateContact() == false) {
    return;
  }

  var contact = {
    name: fullNameInput.value.trim(),
    phone: phoneNumberInput.value.trim(),
    email: emailAddressInput.value.trim(),
    address: addressInput.value.trim(),
    group: groupInput.value,
    notes: notesInput.value.trim(),
    isFavorite: isFavoriteInput.checked,
    isEmergency: isEmergencyInput.checked
  };

  contactList.push(contact);
  localStorage.setItem("contactContainer", JSON.stringify(contactList));

  clearInputs();
  displayContacts();
  contactModal.hide();

  Swal.fire({
    icon: "success",
    title: "Added!",
    text: "Contact added successfully",
    timer: 1500,
    showConfirmButton: false
  });
}

function clearInputs() {
  fullNameInput.value = "";
  phoneNumberInput.value = "";
  emailAddressInput.value = "";
  addressInput.value = "";
  groupInput.value = "";
  notesInput.value = "";
  isFavoriteInput.checked = false;
  isEmergencyInput.checked = false;
}


function validateContact() {
  var nameRegex = /^[a-zA-Z\u0600-\u06FF\s]{2,50}$/;
  var phoneRegex = /^01[0125][0-9]{8}$/;
  var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (nameRegex.test(fullNameInput.value.trim()) == false) {
    Swal.fire({
      icon: "error",
      title: "Invalid Name",
      text: "Please enter a valid name (at least 2 letters)"
    });
    return false;
  }

  if (phoneRegex.test(phoneNumberInput.value.trim()) == false) {
    Swal.fire({
      icon: "error",
      title: "Invalid Phone",
      text: "Please enter a valid Egyptian phone number (e.g. 01012345678)"
    });
    return false;
  }

  if (
    emailAddressInput.value.trim() != "" &&
    emailRegex.test(emailAddressInput.value.trim()) == false
  ) {
    Swal.fire({
      icon: "error",
      title: "Invalid Email",
      text: "Please enter a valid email address"
    });
    return false;
  }

  return true;
}

function getInitials(name) {
  var words = name.trim().split(" ");
  if (words.length > 1) {
    return (words[0][0] + words[1][0]).toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

function displayContacts() {
  var cartona = "";
  var favCartona = "";
  var emgCartona = "";

  var favCounter = 0;
  var emgCounter = 0;

  for (var i = 0; i < contactList.length; i++) {
    var initials = getInitials(contactList[i].name);

    var avatarBadges = "";
    if (contactList[i].isFavorite) {
      avatarBadges += " favorite";
      favCounter++;
      favCartona += `
        <div class="sidebar-contact-card">
          <div class="sidebar-contact-avatar" style="background: #3b82f6">
            ${initials}
          </div>
          <div class="sidebar-contact-info">
            <h5>${contactList[i].name}</h5>
            <p>${contactList[i].phone}</p>
          </div>
          <a href="tel:${contactList[i].phone}" class="sidebar-call-btn favorites-call">
            <i class="fas fa-phone"></i>
          </a>
        </div>
      `;
    }

    if (contactList[i].isEmergency) {
      avatarBadges += " emergency";
      emgCounter++;
      emgCartona += `
        <div class="sidebar-contact-card">
          <div class="sidebar-contact-avatar" style="background: #ef4444">
            ${initials}
          </div>
          <div class="sidebar-contact-info">
            <h5>${contactList[i].name}</h5>
            <p>${contactList[i].phone}</p>
          </div>
          <a href="tel:${contactList[i].phone}" class="sidebar-call-btn emergency-call">
            <i class="fas fa-phone"></i>
          </a>
        </div>
      `;
    }

    cartona += createCardHTML(contactList[i], i, initials, avatarBadges);
  }

  if (contactList.length == 0) {
    rowData.innerHTML = `<p class="alert alert-danger text-center">No contacts found</p>`;
  } else {
    rowData.innerHTML = cartona;
  }

  favoritesList.innerHTML =
    favCartona != "" ? favCartona : `<p class="empty-state">No favorite contacts</p>`;
  emergencyList.innerHTML =
    emgCartona != "" ? emgCartona : `<p class="empty-state">No emergency contacts</p>`;

  totalContacts.innerHTML = contactList.length;
  contactsCount.innerHTML = contactList.length;
  favoritesCount.innerHTML = favCounter;
  emergencyCount.innerHTML = emgCounter;
}

function createCardHTML(contact, index, initials, avatarBadges) {
  var groupTag = "";
  if (contact.group != "") {
    groupTag = `<span class="tag ${contact.group}">${contact.group}</span>`;
  }

  var emergencyTag = "";
  if (contact.isEmergency) {
    emergencyTag = `<span class="tag emergency"><i class="fas fa-heartbeat"></i> Emergency</span>`;
  }

  return `
    <div class="col-md-6">
      <div class="contact-card">
        <div class="contact-header">
          <div class="contact-avatar bg-primary${avatarBadges}">
            ${initials}
          </div>
          <div class="contact-info">
            <h4>${contact.name}</h4>
          </div>
        </div>
        <div class="contact-details">
          <div class="contact-detail phone">
            <i class="fas fa-phone"></i>
            <span>${contact.phone}</span>
          </div>
          <div class="contact-detail email">
            <i class="fas fa-envelope"></i>
            <span>${contact.email || "No email"}</span>
          </div>
          <div class="contact-detail address">
            <i class="fas fa-map-marker-alt"></i>
            <span>${contact.address || "No address"}</span>
          </div>
        </div>
        <div class="contact-tags">
          ${groupTag}
          ${emergencyTag}
        </div>
        <div class="contact-actions">
          <a href="tel:${contact.phone}" class="contact-action call" title="Call">
            <i class="fas fa-phone"></i>
          </a>
          <a href="mailto:${contact.email}" class="contact-action email" title="Email">
            <i class="fas fa-envelope"></i>
          </a>
          <button onclick="toggleFavorite(${index})" class="contact-action favorite ${contact.isFavorite ? "active" : ""}" title="Favorite">
            <i class="${contact.isFavorite ? "fas" : "far"} fa-star"></i>
          </button>
          <button onclick="toggleEmergency(${index})" class="contact-action emergency ${contact.isEmergency ? "active" : ""}" title="Emergency">
            <i class="${contact.isEmergency ? "fas" : "far"} fa-heart"></i>
          </button>
          <button onclick="setFormForUpdate(${index})" class="contact-action" title="Edit">
            <i class="fas fa-edit"></i>
          </button>
          <button onclick="deleteContact(${index})" class="contact-action delete" title="Delete">
            <i class="fas fa-trash"></i>
          </button>
        </div>
      </div>
    </div>
  `;
}

function deleteContact(index) {
  Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    cancelButtonColor: "#3085d6",
    confirmButtonText: "Yes, delete it!"
  }).then(function (result) {
    if (result.isConfirmed) {
      contactList.splice(index, 1);
      localStorage.setItem("contactContainer", JSON.stringify(contactList));
      displayContacts();

      Swal.fire({
        icon: "success",
        title: "Deleted!",
        text: "Contact has been deleted.",
        timer: 1500,
        showConfirmButton: false
      });
    }
  });
}

function prepareAddModal() {
  clearInputs();
  modalTitle.innerHTML = "Add New Contact";
  saveContactBtn.classList.remove("d-none");
  updateContactBtn.classList.add("d-none");
}

function setFormForUpdate(index) {
  currentIndex = index;

  fullNameInput.value = contactList[index].name;
  phoneNumberInput.value = contactList[index].phone;
  emailAddressInput.value = contactList[index].email;
  addressInput.value = contactList[index].address;
  groupInput.value = contactList[index].group;
  notesInput.value = contactList[index].notes;
  isFavoriteInput.checked = contactList[index].isFavorite;
  isEmergencyInput.checked = contactList[index].isEmergency;

  modalTitle.innerHTML = "Update Contact";
  saveContactBtn.classList.add("d-none");
  updateContactBtn.classList.remove("d-none");

  contactModal.show();
}

function updateContact() {
  if (validateContact() == false) {
    return;
  }

  contactList[currentIndex] = {
    name: fullNameInput.value.trim(),
    phone: phoneNumberInput.value.trim(),
    email: emailAddressInput.value.trim(),
    address: addressInput.value.trim(),
    group: groupInput.value,
    notes: notesInput.value.trim(),
    isFavorite: isFavoriteInput.checked,
    isEmergency: isEmergencyInput.checked
  };

  localStorage.setItem("contactContainer", JSON.stringify(contactList));
  clearInputs();
  displayContacts();
  contactModal.hide();

  Swal.fire({
    icon: "success",
    title: "Updated!",
    text: "Contact updated successfully",
    timer: 1500,
    showConfirmButton: false
  });
}

function toggleFavorite(index) {
  contactList[index].isFavorite = !contactList[index].isFavorite;
  localStorage.setItem("contactContainer", JSON.stringify(contactList));
  displayContacts();
}

function toggleEmergency(index) {
  contactList[index].isEmergency = !contactList[index].isEmergency;
  localStorage.setItem("contactContainer", JSON.stringify(contactList));
  displayContacts();
}

function searchContact() {
  var term = searchInput.value.toLowerCase().trim();
  var cartona = "";

  for (var i = 0; i < contactList.length; i++) {
    if (
      contactList[i].name.toLowerCase().includes(term) ||
      contactList[i].phone.toLowerCase().includes(term) ||
      contactList[i].email.toLowerCase().includes(term)
    ) {
      var initials = getInitials(contactList[i].name);
      var avatarBadges = "";
      if (contactList[i].isFavorite) avatarBadges += " favorite";
      if (contactList[i].isEmergency) avatarBadges += " emergency";

      cartona += createCardHTML(contactList[i], i, initials, avatarBadges);
    }
  }

  if (cartona == "") {
    rowData.innerHTML = `<p class="alert alert-danger text-center">No contacts found</p>`;
  } else {
    rowData.innerHTML = cartona;
  }
}