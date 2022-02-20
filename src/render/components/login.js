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

            <SmartForm 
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
                    name: 'name',
                    value: null,
                    placeholder: 'Name'
                }]"
                :channel="'auth'"
                :modifier="'Login or enter name to register.'"
            />

        </div>`
}

export default Login;