import SmartForm from "./form.js";

const Login =
{
    components: {
        SmartForm
    },

    setup()
    {
        return;
    },

    template: `
        <div id="login">

            <!-- <SmartForm 
                :fields="[{
                    name: 'email',
                    value: null,
                    placeholder: 'Email',
                },
                {
                    name: 'password',
                    value: null,
                    placeholder: 'Password'
                },
                {
                    name: 'repassword',
                    value: null,
                    placeholder: 'Re-Password'
                }]"
                :channel="'auth'"
                :modifier="'Login or re-enter password to register.'"
            /> -->

        </div>`
}

export default Login;