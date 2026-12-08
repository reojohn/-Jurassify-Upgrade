import axios from 'axios';
axios.defaults.headers.common['X-Requested-With'] = 'XMLHttpRequest';
// Axios reads Laravel's current XSRF-TOKEN cookie for same-origin requests.
