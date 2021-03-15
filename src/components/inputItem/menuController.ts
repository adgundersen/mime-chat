



export default function useMenu() {

    const submitSuggestion = (suggestion: string) => {
        console.log(`Submit...${suggestion}`)

        // // Render the message immediately and get its unique id.
        // const uid = render(suggestion, false, "", "sf");

        // // Then send it to the backend for processing.
        // const clientM = clientMessage(suggestion, false, uid);
        // post('client-message', clientM);
    }

    return {
        submitSuggestion
    }
    
}