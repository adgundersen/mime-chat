
import {config} from "@/config";
import fs from 'fs';

export const saveToJson = (fileName: string, data: any) => {

    fs.writeFile(config.configPath + fileName, JSON.stringify(data), (err) => {
        if (err) {
            console.log("Error when saving to json.")
        }
    })

}
