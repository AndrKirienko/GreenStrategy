import * as signIn from './_sign-in';
import * as logout from "./_logout";
import * as tabsSelector from "./_tabs-selector";
import * as createPublicationForm from "./_create-publication-form";
import * as pubFunctions from './_pubs.js';

window.csrfToken = document.querySelector('meta[name="csrf-token"]').getAttribute('content');


document.addEventListener("DOMContentLoaded", () => {
  try {
    signIn.initSignIn();
    logout.initLogOut();
    tabsSelector.initTabsSelector();
    createPublicationForm.initCreatePublicationForm();
    pubFunctions.initPubs();

  } catch (error) {
    console.error('Error during module initialization:', error);
  }
});
