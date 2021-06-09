export const saveToJson = (fileName: string, data: any) => {

    fs.writeFile(configPath + fileName, JSON.stringify(data), (err) => {
        if (err) {
            console.log("Error when saving to json.")
        }      
    })

}