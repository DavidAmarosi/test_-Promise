import { log } from "console";
import fs from "fs/promises";
async function getPeople() {
  try {
    const url = await fetch(`https://spies-test-server-pink.vercel.app/people`);
    const read = await url.json();
    const data = JSON.stringify(read);
    await fs.writeFile("PEOPLE.json", data, "utf8", (arr) => {
      if (arr) {
        console.error("Error writing file:", err);
        return;
      }
    });
  } catch {
    console.log("error user not find");
    return;
  }
}

async function getTranscriptions() {
  try {
    const url = await fetch(
      `https://spies-test-server-pink.vercel.app/Transcriptions`
    );
    const read = await url.json();
    const data = JSON.stringify(read);
    await fs.writeFile("Transcriptions.json", data, "utf8", (arr) => {
      if (arr) {
        console.error("Error writing file:", err);
        return;
      }
    });
  } catch {
    console.log("error user not find");
    return;
  }
}
export async function search_by_name(name) {
  let data;
  try {
    data = await fs.readFile("PEOPLE.json", "utf8");
    const jsonData = JSON.parse(data);
    let sum = 0;
    
    for (let index = 0; index < jsonData.length; index++) {
      if (jsonData[index].name == name) {
        sum += 1;
        console.log(jsonData[index]);
      }
    };
    if (sum == 0) {
    console.log("The person you were looking for was not found.");
    } 
  } catch(err) {
    console.error(err);
  }
}

// console.log(search_by_name("Eal"));

export async function search_by_age(age) {
  let data;
  try {
    data = await fs.readFile("PEOPLE.json", "utf8");
    const jsonData = JSON.parse(data);

    let sum = 0;
    const allpeople = [];
    for (let index = 0; index < jsonData.length; index++) {
      if (jsonData[index].age == age) {
        sum += 1;
        allpeople.push(jsonData[index]);
      }
    }
    if (sum == 0) {
      console.log("The person you were looking for was not found.");
    } else {
      console.log(allpeople);
    }
  } catch {
    console.error("error");
  }
}
export async function findingDangerousPeople(){
    let data;
    try {
        data = await fs.readFile("Transcriptions.json", "utf8");
        const jsonData = JSON.parse(data);
        let allTranscriptions = []
        for (let index = 0; index < jsonData.length; index++) {
            let count = 0;
            if (jsonData[index].content.includes("death")){
                count += 1
            }
            if (jsonData[index].content.includes("knife")){
                count += 1
            }
            if (jsonData[index].content.includes("bomb")){
                count += 1
            }
            if (jsonData[index].content.includes("attack")){
                count += 1
                
            }
            jsonData[index].Dangerous = count
            allTranscriptions.push({age: jsonData[index].age, Dangerous: jsonData[index].Dangerous})
            
            console.log(`the level is ${jsonData[index].Dangerous}`);
            
        }
        return allTranscriptions

    } catch{console.error("error");
    }
}
export function n(data){
    const listi = []
    let obj = {age: 0,
        Dangerous: []
    }
    for (let index = 0; index < data.length; index++) {
         
        for (let j = 0; j < listi.length; j++) {
            let sum = 0
            if (data[index].age == listi[j].age){
                listi[j].Dangerous.push(data[index].Dangerous)
                sum +=1
            }}
            if (sum == 0){
                obj.age = data[index].age
                obj.Dangerous.push(data[index].Dangerous)
                listi.push(obj)
                
            }
            continue
            
        }   return listi
    }
    
    
data = await findingDangerousPeople();

    
    // // getPeople()
    // // getTranscriptions()
// search_by_age(22)
