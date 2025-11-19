import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';
import { BehaviorSubject } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class DataserviceService {
  constructor(private http: HttpClient) {}

  getPrescriptions(): Observable<any[]> {
    return this.http.get<any[]>('http://localhost:3000/api/prescriptions');
  }
  doctors = [
    
      {
        id: 1,
        name: "Dr. Mohamed Hassan",
        specialty: "ENT",
        address: "Main Road, Heliopolis, Cairo, Egypt",
        phone: "01839677608",
        fees: 350,
        image: "../assets/d1.jpeg",
        mapLink: "https://maps.google.com/?q=Main+Road,Heliopolis,Cairo"
    },
    {
        id: 2,
        name: "Dr. Sarah Adel",
        specialty: "Psychiatrist",
        address: "Sunset Blvd, Hadayeq El Kobba, Cairo, Egypt",
        phone: "01788375792",
        fees: 500,
        image: "../assets/d5.jpeg",
        mapLink: "https://maps.google.com/?q=Sunset+Blvd,Hadayeq+El+Kobba,Cairo"
    },
    {
        id: 3,
        name: "Dr. Ahmed Youssef",
        specialty: "Gynecologist",
        address: "Street 1, Heliopolis, Cairo, Egypt",
        phone: "01732650082",
        fees: 400,
        image: "../assets/d2.jpeg",
        mapLink: "https://maps.google.com/?q=Street+1,Heliopolis,Cairo"
    },
    {
        id: 4,
        name: "Dr. Hala Mostafa",
        specialty: "Cardiologist",
        address: "Tahrir St, Maadi, Cairo, Egypt",
        phone: "01758745678",
        fees: 450,
        image: "../assets/d6.jpeg",
        mapLink: "https://maps.google.com/?q=Tahrir+St,Maadi,Cairo"
    },
    {
        id: 5,
        name: "Dr. Karim Nabil",
        specialty: "Dentist",
        address: "October Road, Nasr City, Cairo, Egypt",
        phone: "01234956781",
        fees: 300,
        image: "../assets/d3.jpeg",
        mapLink: "https://maps.google.com/?q=October+Road,Nasr+City,Cairo"
    },
    {
        id: 6,
        name: "Dr. Laila Fathy",
        specialty: "Dermatologist",
        address: "Palm Street, Zamalek, Cairo, Egypt",
        phone: "01548796321",
        fees: 400,
        image: "../assets/d8.jpeg",
        mapLink: "https://maps.google.com/?q=Palm+Street,Zamalek,Cairo"
    },
    {
        id: 7,
        name: "Dr. Tamer Kamel",
        specialty: "Neurologist",
        address: "Victory Ave, Shubra, Cairo, Egypt",
        phone: "01722334678",
        fees: 500,
        image: "../assets/d4.jpeg",
        mapLink: "https://maps.google.com/?q=Victory+Ave,Shubra,Cairo"
    },
    {
        id: 8,
        name: "Dr. Dina Sobhy",
        specialty: "Pediatrician",
        address: "Unity St, Mohandessin, Cairo, Egypt",
        phone: "01044455666",
        fees: 250,
        image: "../assets/d9.jpeg",
        mapLink: "https://maps.google.com/?q=Unity+St,Mohandessin,Cairo"
    },
    {
        id: 9,
        name: "Dr. Yasser El Said",
        specialty: "Orthopedic",
        address: "Street 23, 6th of October, Cairo, Egypt",
        phone: "01912345678",
        fees: 300,
        image: "../assets/d7.jpeg",
        mapLink: "https://maps.google.com/?q=Street+23,6th+of+October,Cairo"
    },
    {
        id: 10,
        name: "Dr. Mona El Shazly",
        specialty: "General Practitioner",
        address: "Sunset Blvd, Dokki, Cairo, Egypt",
        phone: "01878789999",
        fees: 200,
        image: "../assets/d10.jpeg",
        mapLink: "https://maps.google.com/?q=Sunset+Blvd,Dokki,Cairo"
    },
    {
        id: 11,
        name: "Dr. Omar Khaled",
        specialty: "Urologist",
        address: "Nile St, Giza, Cairo, Egypt",
        phone: "01123456789",
        fees: 350,
        image: "../assets/d1.jpeg",
        mapLink: "https://maps.google.com/?q=Nile+St,Giza,Cairo"
    },
    {
        id: 12,
        name: "Dr. Nourhan Ali",
        specialty: "Ophthalmologist",
        address: "Corniche El Nil, Maadi, Cairo, Egypt",
        phone: "01234567890",
        fees: 400,
        image: "../assets/d6.jpeg",
        mapLink: "https://maps.google.com/?q=Corniche+El+Nil,Maadi,Cairo"
    },
    {
        id: 13,
        name: "Dr. Mahmoud Ezzat",
        specialty: "Gastroenterologist",
        address: "El Tahrir St, Dokki, Cairo, Egypt",
        phone: "01098765432",
        fees: 450,
        image: "../assets/d7.jpeg",
        mapLink: "https://maps.google.com/?q=El+Tahrir+St,Dokki,Cairo"
    },
    {
        id: 14,
        name: "Dr. Fatma Zaki",
        specialty: "Endocrinologist",
        address: "El Hegaz St, Heliopolis, Cairo, Egypt",
        phone: "01567890123",
        fees: 400,
        image: "../assets/d9.jpeg",
        mapLink: "https://maps.google.com/?q=El+Hegaz+St,Heliopolis,Cairo"
    },
    {
        id: 15,
        name: "Dr. Amr Samir",
        specialty: "Pulmonologist",
        address: "Gamal Abdel Nasser St, Nasr City, Cairo, Egypt",
        phone: "01789012345",
        fees: 350,
        image: "../assets/d2.jpeg",
        mapLink: "https://maps.google.com/?q=Gamal+Abdel+Nasser+St,Nasr+City,Cairo"
    },
    {
        id: 16,
        name: "Dr. Heba Gamal",
        specialty: "Rheumatologist",
        address: "El Merghany St, Heliopolis, Cairo, Egypt",
        phone: "01901234567",
        fees: 400,
        image: "../assets/d10.jpeg",
        mapLink: "https://maps.google.com/?q=El+Merghany+St,Heliopolis,Cairo"
    },
    {
        id: 17,
        name: "Dr. Khaled Mostafa",
        specialty: "Oncologist",
        address: "El Khalifa El Mamoun St, Heliopolis, Cairo, Egypt",
        phone: "01812345678",
        fees: 500,
        image: "../assets/d1.jpeg",
        mapLink: "https://maps.google.com/?q=El+Khalifa+El+Mamoun+St,Heliopolis,Cairo"
    },
    {
        id: 18,
        name: "Dr. Rania Ehab",
        specialty: "Nephrologist",
        address: "El Nozha St, Nasr City, Cairo, Egypt",
        phone: "01678901234",
        fees: 450,
        image: "../assets/d6.jpeg",
        mapLink: "https://maps.google.com/?q=El+Nozha+St,Nasr+City,Cairo"
    },
    {
        id: 19,
        name: "Dr. Sherif Adel",
        specialty: "Hematologist",
        address: "El Tayaran St, Nasr City, Cairo, Egypt",
        phone: "01456789012",
        fees: 400,
        image: "../assets/d3.jpeg",
        mapLink: "https://maps.google.com/?q=El+Tayaran+St,Nasr+City,Cairo"
    },
    {
        id: 20,
        name: "Dr. Noha Ibrahim",
        specialty: "Allergist",
        address: "Abbas El Akkad St, Nasr City, Cairo, Egypt",
        phone: "01345678901",
        fees: 350,
        image: "../assets/d8.jpeg",
        mapLink: "https://maps.google.com/?q=Abbas+El+Akkad+St,Nasr+City,Cairo"
    },
    {
      id: 21,
      name: "Dr. Hany Mahmoud",
      specialty: "ENT",
      address: "El Orouba St, Heliopolis, Cairo, Egypt",
      phone: "01267890123",
      fees: 350,
      image: "../assets/d3.jpeg",
      mapLink: "https://maps.google.com/?q=El+Orouba+St,Heliopolis,Cairo"
  },
  {
      id: 22,
      name: "Dr. Salma Tarek",
      specialty: "Psychiatrist",
      address: "El Gomhouria St, Downtown, Cairo, Egypt",
      phone: "01178901234",
      fees: 500,
      image: "../assets/d10.jpeg",
      mapLink: "https://maps.google.com/?q=El+Gomhouria+St,Downtown,Cairo"
  },
  {
      id: 24,
      name: "Dr. Marwa Sami",
      specialty: "Cardiologist",
      address: "El Batal Ahmed Abdel Aziz St, Mohandessin, Cairo, Egypt",
      phone: "01923456789",
      fees: 450,
      image: "../assets/d9.jpeg",
      mapLink: "https://maps.google.com/?q=El+Batal+Ahmed+Abdel+Aziz+St,Mohandessin,Cairo"
  },
  {
      id: 25,
      name: "Dr. Youssef Hamed",
      specialty: "Dentist",
      address: "El Sudan St, Mohandessin, Cairo, Egypt",
      phone: "01834567890",
      fees: 300,
      image: "../assets/d1.jpeg",
      mapLink: "https://maps.google.com/?q=El+Sudan+St,Mohandessin,Cairo"
  },
  {
      id: 26,
      name: "Dr. Aya Reda",
      specialty: "Dermatologist",
      address: "El Shams St, Heliopolis, Cairo, Egypt",
      phone: "01745678901",
      fees: 400,
      image: "../assets/d6.jpeg",
      mapLink: "https://maps.google.com/?q=El+Shams+St,Heliopolis,Cairo"
  },
  {
      id: 27,
      name: "Dr. Tarek Nasser",
      specialty: "Neurologist",
      address: "El Nasr St, Maadi, Cairo, Egypt",
      phone: "01656789012",
      fees: 500,
      image: "../assets/d4.jpeg",
      mapLink: "https://maps.google.com/?q=El+Nasr+St,Maadi,Cairo"
  },
  {
      id: 28,
      name: "Dr. Mai Adel",
      specialty: "Pediatrician",
      address: "El Mahatta St, Shubra, Cairo, Egypt",
      phone: "01567890123",
      fees: 250,
      image: "../assets/d8.jpeg",
      mapLink: "https://maps.google.com/?q=El+Mahatta+St,Shubra,Cairo"
  },
  {
      id: 29,
      name: "Dr. Sami Zaki",
      specialty: "Orthopedic",
      address: "El Ahram St, Giza, Cairo, Egypt",
      phone: "01478901234",
      fees: 300,
      image: "../assets/d7.jpeg",
      mapLink: "https://maps.google.com/?q=El+Ahram+St,Giza,Cairo"
  },
  {
      id: 30,
      name: "Dr. Lamyaa Mostafa",
      specialty: "General Practitioner",
      address: "El Haram St, Giza, Cairo, Egypt",
      phone: "01389012345",
      fees: 200,
      image: "../assets/d10.jpeg",
      mapLink: "https://maps.google.com/?q=El+Haram+St,Giza,Cairo"
  },
  {
      id: 31,
      name: "Dr. Amgad Salem",
      specialty: "Urologist",
      address: "El Mokatam St, Mokatam, Cairo, Egypt",
      phone: "01290123456",
      fees: 350,
      image: "../assets/d2.jpeg",
      mapLink: "https://maps.google.com/?q=El+Mokatam+St,Mokatam,Cairo"
  },
  {
      id: 32,
      name: "Dr. Shaimaa Tarek",
      specialty: "Ophthalmologist",
      address: "El Zohour St, Nasr City, Cairo, Egypt",
      phone: "01101234567",
      fees: 400,
      image: "../assets/d6.jpeg",
      mapLink: "https://maps.google.com/?q=El+Zohour+St,Nasr+City,Cairo"
  },
  {
      id: 33,
      name: "Dr. Wael Fathy",
      specialty: "Gastroenterologist",
      address: "El Nile St, Agouza, Cairo, Egypt",
      phone: "01023456789",
      fees: 450,
      image: "../assets/d7.jpeg",
      mapLink: "https://maps.google.com/?q=El+Nile+St,Agouza,Cairo"
  },
  {
      id: 34,
      name: "Dr. Hanaa Sami",
      specialty: "Endocrinologist",
      address: "El Messaha St, Dokki, Cairo, Egypt",
      phone: "01934567890",
      fees: 400,
      image: "../assets/d5.jpeg",
      mapLink: "https://maps.google.com/?q=El+Messaha+St,Dokki,Cairo"
  },
  {
      id: 35,
      name: "Dr. Mostafa Emad",
      specialty: "Pulmonologist",
      address: "El Falaki St, Downtown, Cairo, Egypt",
      phone: "01845678901",
      fees: 350,
      image: "../assets/d3.jpeg",
      mapLink: "https://maps.google.com/?q=El+Falaki+St,Downtown,Cairo"
  },
  {
      id: 36,
      name: "Dr. Nada Khaled",
      specialty: "Rheumatologist",
      address: "El Teseen St, New Cairo, Cairo, Egypt",
      phone: "01756789012",
      fees: 400,
      image: "../assets/d10.jpeg",
      mapLink: "https://maps.google.com/?q=El+Teseen+St,New+Cairo,Cairo"
  },
  {
      id: 37,
      name: "Dr. Hossam Nour",
      specialty: "Oncologist",
      address: "El Rehab St, New Cairo, Cairo, Egypt",
      phone: "01667890123",
      fees: 500,
      image: "../assets/d1.jpeg",
      mapLink: "https://maps.google.com/?q=El+Rehab+St,New+Cairo,Cairo"
  },
  {
      id: 38,
      name: "Dr. Mona Adel",
      specialty: "Nephrologist",
      address: "El Sheikh Zayed St, Sheikh Zayed, Cairo, Egypt",
      phone: "01578901234",
      fees: 450,
      image: "../assets/d8.jpeg",
      mapLink: "https://maps.google.com/?q=El+Sheikh+Zayed+St,Sheikh+Zayed,Cairo"
  },
  {
      id: 39,
      name: "Dr. Khaled Samir",
      specialty: "Hematologist",
      address: "El Moshir St, New Cairo, Cairo, Egypt",
      phone: "01489012345",
      fees: 400,
      image: "../assets/d4.jpeg",
      mapLink: "https://maps.google.com/?q=El+Moshir+St,New+Cairo,Cairo"
  },
  {
      id: 40,
      name: "Dr. Reem Tarek",
      specialty: "Allergist",
      address: "El Banafseg St, New Cairo, Cairo, Egypt",
      phone: "01390123456",
      fees: 350,
      image: "../assets/d5.jpeg",
      mapLink: "https://maps.google.com/?q=El+Banafseg+St,New+Cairo,Cairo"
  },
  {
      id: 46,
      name: "Dr. Ali Hamed",
      specialty: "Dentist",
      address: "El Horreya St, Heliopolis, Cairo, Egypt",
      phone: "01756789012",
      fees: 300,
      image: "../assets/d2.jpeg",
      mapLink: "https://maps.google.com/?q=El+Horreya+St,Heliopolis,Cairo"
  },
  {
      id: 47,
      name: "Dr. Maha Khaled",
      specialty: "Dermatologist",
      address: "El Nady St, Maadi, Cairo, Egypt",
      phone: "01667890123",
      fees: 400,
      image: "../assets/d9.jpeg",
      mapLink: "https://maps.google.com/?q=El+Nady+St,Maadi,Cairo"
  },
  {
      id: 48,
      name: "Dr. Omar Tarek",
      specialty: "Pediatrician",
      address: "El Gamea St, Heliopolis, Cairo, Egypt",
      phone: "01578901234",
      fees: 250,
      image: "../assets/d1.jpeg",
      mapLink: "https://maps.google.com/?q=El+Gamea+St,Heliopolis,Cairo"
  },
  {
      id: 49,
      name: "Dr. Sameh Youssef",
      specialty: "Orthopedic",
      address: "El Methak St, Maadi, Cairo, Egypt",
      phone: "01489012345",
      fees: 300,
      image: "../assets/d3.jpeg",
      mapLink: "https://maps.google.com/?q=El+Methak+St,Maadi,Cairo"
  },
 
  {
    id: 51,
    name: "Dr. Karim Mostafa",
    specialty: "Allergist",
    address: "Street 1, 6th of October, Cairo, Egypt",
    phone: "01012345001",
    fees: 350,
    image: "../assets/d3.jpeg", // Random number for female
    mapLink: "https://maps.google.com/?q=Street+1,6th+of+October,Cairo"
},
{
    id: 52,
    name: "Dr. Aya Zaki",
    specialty: "Allergist",
    address: "Street 2, 6th of October, Cairo, Egypt",
    phone: "01012345002",
    fees: 350,
    image: "../assets/d6.jpeg", // Random number for female
    mapLink: "https://maps.google.com/?q=Street+2,6th+of+October,Cairo"
},
{
    id: 53,
    name: "Dr. Omar Salem",
    specialty: "Allergist",
    address: "Street 3, 6th of October, Cairo, Egypt",
    phone: "01012345003",
    fees: 350,
    image: "../assets/d1.jpeg", // Random number for male
    mapLink: "https://maps.google.com/?q=Street+3,6th+of+October,Cairo"
},
// 6th of October: Cardiologist (3 needed)
{
    id: 54,
    name: "Dr. Nour Ahmed",
    specialty: "Cardiologist",
    address: "Street 4, 6th of October, Cairo, Egypt",
    phone: "01012345004",
    fees: 450,
    image: "../assets/d9.jpeg", // Random number for female
    mapLink: "https://maps.google.com/?q=Street+4,6th+of+October,Cairo"
},
{
    id: 55,
    name: "Dr. Layla Hassan",
    specialty: "Cardiologist",
    address: "Street 5, 6th of October, Cairo, Egypt",
    phone: "01012345005",
    fees: 450,
    image: "../assets/d10.jpeg", // Random number for female
    mapLink: "https://maps.google.com/?q=Street+5,6th+of+October,Cairo"
},
{
    id: 56,
    name: "Dr. Sami Fathy",
    specialty: "Cardiologist",
    address: "Street 6, 6th of October, Cairo, Egypt",
    phone: "01012345006",
    fees: 450,
    image: "../assets/d4.jpeg", // Random number for male
    mapLink: "https://maps.google.com/?q=Street+6,6th+of+October,Cairo"
},
// 6th of October: Dentist (3 needed)
{
    id: 57,
    name: "Dr. Hala Khaled",
    specialty: "Dentist",
    address: "Street 7, 6th of October, Cairo, Egypt",
    phone: "01012345007",
    fees: 300,
    image: "../assets/d6.jpeg", // Random number for female
    mapLink: "https://maps.google.com/?q=Street+7,6th+of+October,Cairo"
},
{
    id: 58,
    name: "Dr. Tarek Youssef",
    specialty: "Dentist",
    address: "Street 8, 6th of October, Cairo, Egypt",
    phone: "01012345008",
    fees: 300,
    image: "../assets/d1.jpeg", // Random number for male
    mapLink: "https://maps.google.com/?q=Street+8,6th+of+October,Cairo"
},
{
    id: 59,
    name: "Dr. Mona Adel",
    specialty: "Dentist",
    address: "Street 9, 6th of October, Cairo, Egypt",
    phone: "01012345009",
    fees: 300,
    image: "../assets/d5.jpeg", // Random number for female
    mapLink: "https://maps.google.com/?q=Street+9,6th+of+October,Cairo"
},
    // 6th of October: Dermatologist (3 needed)
    {
        id: 60,
        name: "Dr. Reem Tarek",
        specialty: "Dermatologist",
        address: "Street 10, 6th of October, Cairo, Egypt",
        phone: "01012345010",
        fees: 400,
        image: "../assets/d1.jpeg",
        mapLink: "https://maps.google.com/?q=Street+10,6th+of+October,Cairo"
    },
    {
        id: 61,
        name: "Dr. Khaled Samir",
        specialty: "Dermatologist",
        address: "Street 11, 6th of October, Cairo, Egypt",
        phone: "01012345011",
        fees: 400,
        image: "../assets/d1.jpeg",
        mapLink: "https://maps.google.com/?q=Street+11,6th+of+October,Cairo"
    },
    {
        id: 62,
        name: "Dr. Nada Emad",
        specialty: "Dermatologist",
        address: "Street 12, 6th of October, Cairo, Egypt",
        phone: "01012345012",
        fees: 400,
        image: "../assets/d1.jpeg",
        mapLink: "https://maps.google.com/?q=Street+12,6th+of+October,Cairo"
    },
    // 6th of October: Endocrinologist (3 needed)
    {
        id: 63,
        name: "Dr. Hossam Nour",
        specialty: "Endocrinologist",
        address: "Street 13, 6th of October, Cairo, Egypt",
        phone: "01012345013",
        fees: 400,
        image: "../assets/d1.jpeg",
        mapLink: "https://maps.google.com/?q=Street+13,6th+of+October,Cairo"
    },
    {
        id: 64,
        name: "Dr. Shaimaa Ali",
        specialty: "Endocrinologist",
        address: "Street 14, 6th of October, Cairo, Egypt",
        phone: "01012345014",
        fees: 400,
        image: "../assets/d1.jpeg",
        mapLink: "https://maps.google.com/?q=Street+14,6th+of+October,Cairo"
    },
    {
        id: 65,
        name: "Dr. Wael Fathy",
        specialty: "Endocrinologist",
        address: "Street 15, 6th of October, Cairo, Egypt",
        phone: "01012345015",
        fees: 400,
        image: "../assets/d1.jpeg",
        mapLink: "https://maps.google.com/?q=Street+15,6th+of+October,Cairo"
    },
    // 6th of October: ENT (3 needed)
    {
      id: 66,
      name: "Dr. Amgad Salem",
      specialty: "ENT",
      address: "Street 16, 6th of October, Cairo, Egypt",
      phone: "01012345016",
      fees: 350,
      image: "../assets/d3.jpeg", // male
      mapLink: "https://maps.google.com/?q=Street+16,6th+of+October,Cairo"
  },
  {
      id: 67,
      name: "Dr. Nourhan Tarek",
      specialty: "ENT",
      address: "Street 17, 6th of October, Cairo, Egypt",
      phone: "01012345017",
      fees: 350,
      image: "../assets/d6.jpeg", // female
      mapLink: "https://maps.google.com/?q=Street+17,6th+of+October,Cairo"
  },
  {
      id: 68,
      name: "Dr. Sameh Youssef",
      specialty: "ENT",
      address: "Street 18, 6th of October, Cairo, Egypt",
      phone: "01012345018",
      fees: 350,
      image: "../assets/d1.jpeg", // male
      mapLink: "https://maps.google.com/?q=Street+18,6th+of+October,Cairo"
  },
  // 6th of October: Gastroenterologist (3 needed)
  {
      id: 69,
      name: "Dr. Maha Khaled",
      specialty: "Gastroenterologist",
      address: "Street 19, 6th of October, Cairo, Egypt",
      phone: "01012345019",
      fees: 450,
      image: "../assets/d5.jpeg", // female
      mapLink: "https://maps.google.com/?q=Street+19,6th+of+October,Cairo"
  },
  {
      id: 70,
      name: "Dr. Omar Tarek",
      specialty: "Gastroenterologist",
      address: "Street 20, 6th of October, Cairo, Egypt",
      phone: "01012345020",
      fees: 450,
      image: "../assets/d2.jpeg", // male
      mapLink: "https://maps.google.com/?q=Street+20,6th+of+October,Cairo"
  },
  {
      id: 71,
      name: "Dr. Ali Hamed",
      specialty: "Gastroenterologist",
      address: "Street 21, 6th of October, Cairo, Egypt",
      phone: "01012345021",
      fees: 450,
      image: "../assets/d4.jpeg", // male
      mapLink: "https://maps.google.com/?q=Street+21,6th+of+October,Cairo"
  },
  // 6th of October: General Practitioner (3 needed)
  {
      id: 72,
      name: "Dr. Hagar Sami",
      specialty: "General Practitioner",
      address: "Street 22, 6th of October, Cairo, Egypt",
      phone: "01012345022",
      fees: 200,
      image: "../assets/d8.jpeg", // female
      mapLink: "https://maps.google.com/?q=Street+22,6th+of+October,Cairo"
  },
  {
      id: 73,
      name: "Dr. Tamer Adel",
      specialty: "General Practitioner",
      address: "Street 23, 6th of October, Cairo, Egypt",
      phone: "01012345023",
      fees: 200,
      image: "../assets/d1.jpeg", // male
      mapLink: "https://maps.google.com/?q=Street+23,6th+of+October,Cairo"
  },
  {
      id: 74,
      name: "Dr. Zeinab Mostafa",
      specialty: "General Practitioner",
      address: "Street 24, 6th of October, Cairo, Egypt",
      phone: "01012345024",
      fees: 200,
      image: "../assets/d6.jpeg", // female
      mapLink: "https://maps.google.com/?q=Street+24,6th+of+October,Cairo"
  },
    // 6th of October: Gynecologist (3 needed)
    {
        id: 75,
        name: "Dr. Nour El Din",
        specialty: "Gynecologist",
        address: "Street 25, 6th of October, Cairo, Egypt",
        phone: "01012345025",
        fees: 400,
        image: "../assets/d1.jpeg",
        mapLink: "https://maps.google.com/?q=Street+25,6th+of+October,Cairo"
    },
    {
        id: 76,
        name: "Dr. Ahmed Gamal",
        specialty: "Gynecologist",
        address: "Street 26, 6th of October, Cairo, Egypt",
        phone: "01012345026",
        fees: 400,
        image: "../assets/d1.jpeg",
        mapLink: "https://maps.google.com/?q=Street+26,6th+of+October,Cairo"
    },
    {
        id: 77,
        name: "Dr. Reem Tarek",
        specialty: "Gynecologist",
        address: "Street 27, 6th of October, Cairo, Egypt",
        phone: "01012345027",
        fees: 400,
        image: "../assets/d1.jpeg",
        mapLink: "https://maps.google.com/?q=Street+27,6th+of+October,Cairo"
    },
    // 6th of October: Hematologist (3 needed)
    {
        id: 78,
        name: "Dr. Khaled Samir",
        specialty: "Hematologist",
        address: "Street 28, 6th of October, Cairo, Egypt",
        phone: "01012345028",
        fees: 400,
        image: "../assets/d1.jpeg",
        mapLink: "https://maps.google.com/?q=Street+28,6th+of+October,Cairo"
    },
    {
        id: 79,
        name: "Dr. Mona Adel",
        specialty: "Hematologist",
        address: "Street 29, 6th of October, Cairo, Egypt",
        phone: "01012345029",
        fees: 400,
        image: "../assets/d1.jpeg",
        mapLink: "https://maps.google.com/?q=Street+29,6th+of+October,Cairo"
    },
    {
        id: 80,
        name: "Dr. Hossam Nour",
        specialty: "Hematologist",
        address: "Street 30, 6th of October, Cairo, Egypt",
        phone: "01012345030",
        fees: 400,
        image: "../assets/d1.jpeg",
        mapLink: "https://maps.google.com/?q=Street+30,6th+of+October,Cairo"
    },
    // 6th of October: Nephrologist (3 needed)
    {
        id: 81,
        name: "Dr. Nada Khaled",
        specialty: "Nephrologist",
        address: "Street 31, 6th of October, Cairo, Egypt",
        phone: "01012345031",
        fees: 450,
        image: "../assets/d1.jpeg",
        mapLink: "https://maps.google.com/?q=Street+31,6th+of+October,Cairo"
    },
    {
        id: 82,
        name: "Dr. Mostafa Emad",
        specialty: "Nephrologist",
        address: "Street 32, 6th of October, Cairo, Egypt",
        phone: "01012345032",
        fees: 450,
        image: "../assets/d1.jpeg",
        mapLink: "https://maps.google.com/?q=Street+32,6th+of+October,Cairo"
    },
    {
        id: 83,
        name: "Dr. Hanaa Sami",
        specialty: "Nephrologist",
        address: "Street 33, 6th of October, Cairo, Egypt",
        phone: "01012345033",
        fees: 450,
        image: "../assets/d1.jpeg",
        mapLink: "https://maps.google.com/?q=Street+33,6th+of+October,Cairo"
    },
    // 6th of October: Neurologist (3 needed)
    {
        id: 84,
        name: "Dr. Wael Fathy",
        specialty: "Neurologist",
        address: "Street 34, 6th of October, Cairo, Egypt",
        phone: "01012345034",
        fees: 500,
        image: "../assets/d1.jpeg",
        mapLink: "https://maps.google.com/?q=Street+34,6th+of+October,Cairo"
    },
    {
        id: 85,
        name: "Dr. Shaimaa Tarek",
        specialty: "Neurologist",
        address: "Street 35, 6th of October, Cairo, Egypt",
        phone: "01012345035",
        fees: 500,
        image: "../assets/d1.jpeg",
        mapLink: "https://maps.google.com/?q=Street+35,6th+of+October,Cairo"
    },
    {
        id: 86,
        name: "Dr. Amgad Salem",
        specialty: "Neurologist",
        address: "Street 36, 6th of October, Cairo, Egypt",
        phone: "01012345036",
        fees: 500,
        image: "../assets/d1.jpeg",
        mapLink: "https://maps.google.com/?q=Street+36,6th+of+October,Cairo"
    },
    // 6th of October: Oncologist (3 needed)
    {
        id: 87,
        name: "Dr. Nourhan Tarek",
        specialty: "Oncologist",
        address: "Street 37, 6th of October, Cairo, Egypt",
        phone: "01012345037",
        fees: 500,
        image: "../assets/d1.jpeg",
        mapLink: "https://maps.google.com/?q=Street+37,6th+of+October,Cairo"
    },
    {
        id: 88,
        name: "Dr. Sameh Youssef",
        specialty: "Oncologist",
        address: "Street 38, 6th of October, Cairo, Egypt",
        phone: "01012345038",
        fees: 500,
        image: "../assets/d1.jpeg",
        mapLink: "https://maps.google.com/?q=Street+38,6th+of+October,Cairo"
    },
    {
        id: 89,
        name: "Dr. Maha Khaled",
        specialty: "Oncologist",
        address: "Street 39, 6th of October, Cairo, Egypt",
        phone: "01012345039",
        fees: 500,
        image: "../assets/d1.jpeg",
        mapLink: "https://maps.google.com/?q=Street+39,6th+of+October,Cairo"
    },
    // 6th of October: Ophthalmologist (3 needed)
    {
        id: 90,
        name: "Dr. Omar Tarek",
        specialty: "Ophthalmologist",
        address: "Street 40, 6th of October, Cairo, Egypt",
        phone: "01012345040",
        fees: 400,
        image: "../assets/d1.jpeg",
        mapLink: "https://maps.google.com/?q=Street+40,6th+of+October,Cairo"
    },
    {
        id: 91,
        name: "Dr. Ali Hamed",
        specialty: "Ophthalmologist",
        address: "Street 41, 6th of October, Cairo, Egypt",
        phone: "01012345041",
        fees: 400,
        image: "../assets/d1.jpeg",
        mapLink: "https://maps.google.com/?q=Street+41,6th+of+October,Cairo"
    },
    {
        id: 92,
        name: "Dr. Hagar Sami",
        specialty: "Ophthalmologist",
        address: "Street 42, 6th of October, Cairo, Egypt",
        phone: "01012345042",
        fees: 400,
        image: "../assets/d1.jpeg",
        mapLink: "https://maps.google.com/?q=Street+42,6th+of+October,Cairo"
    },
    // 6th of October: Orthopedic (2 needed, 1 existing: ID 9)
    {
        id: 93,
        name: "Dr. Tamer Adel",
        specialty: "Orthopedic",
        address: "Street 43, 6th of October, Cairo, Egypt",
        phone: "01012345043",
        fees: 300,
        image: "../assets/d1.jpeg",
        mapLink: "https://maps.google.com/?q=Street+43,6th+of+October,Cairo"
    },
    {
        id: 94,
        name: "Dr. Zeinab Mostafa",
        specialty: "Orthopedic",
        address: "Street 44, 6th of October, Cairo, Egypt",
        phone: "01012345044",
        fees: 300,
        image: "../assets/d1.jpeg",
        mapLink: "https://maps.google.com/?q=Street+44,6th+of+October,Cairo"
    },
    // 6th of October: Pediatrician (3 needed)
    {
        id: 95,
        name: "Dr. Nour El Din",
        specialty: "Pediatrician",
        address: "Street 45, 6th of October, Cairo, Egypt",
        phone: "01012345045",
        fees: 250,
        image: "../assets/d1.jpeg",
        mapLink: "https://maps.google.com/?q=Street+45,6th+of+October,Cairo"
    },
    {
        id: 96,
        name: "Dr. Ahmed Gamal",
        specialty: "Pediatrician",
        address: "Street 46, 6th of October, Cairo, Egypt",
        phone: "01012345046",
        fees: 250,
        image: "../assets/d1.jpeg",
        mapLink: "https://maps.google.com/?q=Street+46,6th+of+October,Cairo"
    },
    {
        id: 97,
        name: "Dr. Reem Tarek",
        specialty: "Pediatrician",
        address: "Street 47, 6th of October, Cairo, Egypt",
        phone: "01012345047",
        fees: 250,
        image: "../assets/d1.jpeg",
        mapLink: "https://maps.google.com/?q=Street+47,6th+of+October,Cairo"
    },
    // 6th of October: Psychiatrist (3 needed)
    {
        id: 98,
        name: "Dr. Khaled Samir",
        specialty: "Psychiatrist",
        address: "Street 48, 6th of October, Cairo, Egypt",
        phone: "01012345048",
        fees: 500,
        image: "../assets/d1.jpeg",
        mapLink: "https://maps.google.com/?q=Street+48,6th+of+October,Cairo"
    },
    {
        id: 99,
        name: "Dr. Mona Adel",
        specialty: "Psychiatrist",
        address: "Street 49, 6th of October, Cairo, Egypt",
        phone: "01012345049",
        fees: 500,
        image: "../assets/d1.jpeg",
        mapLink: "https://maps.google.com/?q=Street+49,6th+of+October,Cairo"
    },
    {
        id: 100,
        name: "Dr. Hossam Nour",
        specialty: "Psychiatrist",
        address: "Street 50, 6th of October, Cairo, Egypt",
        phone: "01012345050",
        fees: 500,
        image: "../assets/d1.jpeg ",     
        mapLink: "https://maps.google.com/?q=Street+50,6th+of+October,Cairo"
    },
    // 6th of October: Pulmonologist (3 needed)
    {
        id: 101,
        name: "Dr. Nada Khaled",
        specialty: "Pulmonologist",
        address: "Street 51, 6th of October, Cairo, Egypt",
        phone: "01012345051",
        fees: 350,
        image: "../assets/d1.jpeg",
        mapLink: "https://maps.google.com/?q=Street+51,6th+of+October,Cairo"
    },
    {
        id: 102,
        name: "Dr. Mostafa Emad",
        specialty: "Pulmonologist",
        address: "Street 52, 6th of October, Cairo, Egypt",
        phone: "01012345052",
        fees: 350,
        image: "../assets/d1.jpeg",
        mapLink: "https://maps.google.com/?q=Street+52,6th+of+October,Cairo"
    },
    {
        id: 103,
        name: "Dr. Hanaa Sami",
        specialty: "Pulmonologist",
        address: "Street 53, 6th of October, Cairo, Egypt",
        phone: "01012345053",
        fees: 350,
        image: "../assets/d1.jpeg",
        mapLink: "https://maps.google.com/?q=Street+53,6th+of+October,Cairo"
    },
    // 6th of October: Rheumatologist (3 needed)
    {
        id: 104,
        name: "Dr. Wael Fathy",
        specialty: "Rheumatologist",
        address: "Street 54, 6th of October, Cairo, Egypt",
        phone: "01012345054",
        fees: 400,
        image: "../assets/d1.jpeg",
        mapLink: "https://maps.google.com/?q=Street+54,6th+of+October,Cairo"
    },
    {
        id: 105,
        name: "Dr. Shaimaa Tarek",
        specialty: "Rheumatologist",
        address: "Street 55, 6th of October, Cairo, Egypt",
        phone: "01012345055",
        fees: 400,
        image: "../assets/d1.jpeg",
        mapLink: "https://maps.google.com/?q=Street+55,6th+of+October,Cairo"
    },
    {
        id: 106,
        name: "Dr. Amgad Salem",
        specialty: "Rheumatologist",
        address: "Street 56, 6th of October, Cairo, Egypt",
        phone: "01012345056",
        fees: 400,
        image: "../assets/d1.jpeg",
        mapLink: "https://maps.google.com/?q=Street+56,6th+of+October,Cairo"
    },
    // 6th of October: Urologist (3 needed)
    {
        id: 107,
        name: "Dr. Nourhan Tarek",
        specialty: "Urologist",
        address: "Street 57, 6th of October, Cairo, Egypt",
        phone: "01012345057",
        fees: 350,
        image: "../assets/d1.jpeg",
        mapLink: "https://maps.google.com/?q=Street+57,6th+of+October,Cairo"
    },
    {
        id: 108,
        name: "Dr. Sameh Youssef",
        specialty: "Urologist",
        address: "Street 58, 6th of October, Cairo, Egypt",
        phone: "01012345058",
        fees: 350,
        image: "../assets/d1.jpeg",
        mapLink: "https://maps.google.com/?q=Street+58,6th+of+October,Cairo"
    },
    {
        id: 109,
        name: "Dr. Maha Khaled",
        specialty: "Urologist",
        address: "Street 59, 6th of October, Cairo, Egypt",
        phone: "01012345059",
        fees: 350,
        image: "../assets/d1.jpeg",
        mapLink: "https://maps.google.com/?q=Street+59,6th+of+October,Cairo"
    },
    // Agouza: Allergist (3 needed)
    {
        id: 110,
        name: "Dr. Omar Tarek",
        specialty: "Allergist",
        address: "Street 1, Agouza, Cairo, Egypt",
        phone: "01012345060",
        fees: 350,
        image: "../assets/d1.jpeg",
        mapLink: "https://maps.google.com/?q=Street+1,Agouza,Cairo"
    },
    {
      id: 111,
      name: "Dr. Ali Hamed",
      specialty: "Allergist",
      address: "Street 2, Agouza, Cairo, Egypt",
      phone: "01012345061",
      fees: 350,
      image: "../assets/d1.jpeg",
      mapLink: "https://maps.google.com/?q=Street+2,Agouza,Cairo"
  },
  {
      id: 112,
      name: "Dr. Karim Mostafa",
      specialty: "Allergist",
      address: "Street 3, Agouza, Cairo, Egypt",
      phone: "01012345062",
      fees: 350,
      image: "../assets/d1.jpeg",
      mapLink: "https://maps.google.com/?q=Street+3,Agouza,Cairo"
  },
  {
      id: 113,
      name: "Dr. Aya Zaki",
      specialty: "Cardiologist",
      address: "Street 4, Agouza, Cairo, Egypt",
      phone: "01012345063",
      fees: 450,
      image: "../assets/d1.jpeg",
      mapLink: "https://maps.google.com/?q=Street+4,Agouza,Cairo"
  },
  {
      id: 114,
      name: "Dr. Nour Ahmed",
      specialty: "Cardiologist",
      address: "Street 5, Agouza, Cairo, Egypt",
      phone: "01012345064",
      fees: 450,
      image: "../assets/d1.jpeg",
      mapLink: "https://maps.google.com/?q=Street+5,Agouza,Cairo"
  },
  {
      id: 115,
      name: "Dr. Layla Hassan",
      specialty: "Cardiologist",
      address: "Street 6, Agouza, Cairo, Egypt",
      phone: "01012345065",
      fees: 450,
      image: "../assets/d1.jpeg",
      mapLink: "https://maps.google.com/?q=Street+6,Agouza,Cairo"
  },
  {
      id: 116,
      name: "Dr. Sami Fathy",
      specialty: "Dentist",
      address: "Street 7, Agouza, Cairo, Egypt",
      phone: "01012345066",
      fees: 300,
      image: "../assets/d1.jpeg",
      mapLink: "https://maps.google.com/?q=Street+7,Agouza,Cairo"
  },
  {
      id: 117,
      name: "Dr. Hala Khaled",
      specialty: "Dentist",
      address: "Street 8, Agouza, Cairo, Egypt",
      phone: "01012345067",
      fees: 300,
      image: "../assets/d1.jpeg",
      mapLink: "https://maps.google.com/?q=Street+8,Agouza,Cairo"
  },
  {
      id: 118,
      name: "Dr. Tarek Youssef",
      specialty: "Dentist",
      address: "Street 9, Agouza, Cairo, Egypt",
      phone: "01012345068",
      fees: 300,
      image: "../assets/d1.jpeg",
      mapLink: "https://maps.google.com/?q=Street+9,Agouza,Cairo"
  },
  {
      id: 119,
      name: "Dr. Mona Adel",
      specialty: "Dermatologist",
      address: "Street 10, Agouza, Cairo, Egypt",
      phone: "01012345069",
      fees: 400,
      image: "../assets/d1.jpeg",
      mapLink: "https://maps.google.com/?q=Street+10,Agouza,Cairo"
  },
  {
      id: 120,
      name: "Dr. Reem Tarek",
      specialty: "Dermatologist",
      address: "Street 11, Agouza, Cairo, Egypt",
      phone: "01012345070",
      fees: 400,
      image: "../assets/d1.jpeg",
      mapLink: "https://maps.google.com/?q=Street+11,Agouza,Cairo"
  },
  {
      id: 121,
      name: "Dr. Khaled Samir",
      specialty: "Dermatologist",
      address: "Street 12, Agouza, Cairo, Egypt",
      phone: "01012345071",
      fees: 400,
      image: "../assets/d1.jpeg",
      mapLink: "https://maps.google.com/?q=Street+12,Agouza,Cairo"
  },
  {
      id: 122,
      name: "Dr. Nada Emad",
      specialty: "Endocrinologist",
      address: "Street 13, Agouza, Cairo, Egypt",
      phone: "01012345072",
      fees: 400,
      image: "../assets/d1.jpeg",
      mapLink: "https://maps.google.com/?q=Street+13,Agouza,Cairo"
  },
  {
      id: 123,
      name: "Dr. Hossam Nour",
      specialty: "Endocrinologist",
      address: "Street 14, Agouza, Cairo, Egypt",
      phone: "01012345073",
      fees: 400,
      image: "../assets/d1.jpeg",
      mapLink: "https://maps.google.com/?q=Street+14,Agouza,Cairo"
  },
  {
      id: 124,
      name: "Dr. Shaimaa Ali",
      specialty: "Endocrinologist",
      address: "Street 15, Agouza, Cairo, Egypt",
      phone: "01012345074",
      fees: 400,
      image: "../assets/d1.jpeg",
      mapLink: "https://maps.google.com/?q=Street+15,Agouza,Cairo"
  },
  {
      id: 125,
      name: "Dr. Wael Fathy",
      specialty: "ENT",
      address: "Street 16, Agouza, Cairo, Egypt",
      phone: "01012345075",
      fees: 350,
      image: "../assets/d1.jpeg",
      mapLink: "https://maps.google.com/?q=Street+16,Agouza,Cairo"
  },
  {
      id: 126,
      name: "Dr. Amgad Salem",
      specialty: "ENT",
      address: "Street 17, Agouza, Cairo, Egypt",
      phone: "01012345076",
      fees: 350,
      image: "../assets/d1.jpeg",
      mapLink: "https://maps.google.com/?q=Street+17,Agouza,Cairo"
  },
  {
      id: 127,
      name: "Dr. Nourhan Tarek",
      specialty: "ENT",
      address: "Street 18, Agouza, Cairo, Egypt",
      phone: "01012345077",
      fees: 350,
      image: "../assets/d1.jpeg",
      mapLink: "https://maps.google.com/?q=Street+18,Agouza,Cairo"
  },
  {
      id: 33,
      name: "Dr. Wael Fathy",
      specialty: "Gastroenterologist",
      address: "El Nile St, Agouza, Cairo, Egypt",
      phone: "01023456789",
      fees: 450,
      image: "../assets/d1.jpeg",
      mapLink: "https://maps.google.com/?q=El+Nile+St,Agouza,Cairo"
  },
  {
      id: 128,
      name: "Dr. Sameh Youssef",
      specialty: "Gastroenterologist",
      address: "Street 19, Agouza, Cairo, Egypt",
      phone: "01012345078",
      fees: 450,
      image: "../assets/d1.jpeg",
      mapLink: "https://maps.google.com/?q=Street+19,Agouza,Cairo"
  },
  {
      id: 129,
      name: "Dr. Maha Khaled",
      specialty: "Gastroenterologist",
      address: "Street 20, Agouza, Cairo, Egypt",
      phone: "01012345079",
      fees: 450,
      image: "../assets/d1.jpeg",
      mapLink: "https://maps.google.com/?q=Street+20,Agouza,Cairo"
  },
  {
      id: 130,
      name: "Dr. Hagar Sami",
      specialty: "General Practitioner",
      address: "Street 21, Agouza, Cairo, Egypt",
      phone: "01012345080",
      fees: 200,
      image: "../assets/d1.jpeg",
      mapLink: "https://maps.google.com/?q=Street+21,Agouza,Cairo"
  },
  {
      id: 131,
      name: "Dr. Tamer Adel",
      specialty: "General Practitioner",
      address: "Street 22, Agouza, Cairo, Egypt",
      phone: "01012345081",
      fees: 200,
      image: "../assets/d1.jpeg",
      mapLink: "https://maps.google.com/?q=Street+22,Agouza,Cairo"
  },
  {
      id: 132,
      name: "Dr. Zeinab Mostafa",
      specialty: "General Practitioner",
      address: "Street 23, Agouza, Cairo, Egypt",
      phone: "01012345082",
      fees: 200,
      image: "../assets/d1.jpeg",
      mapLink: "https://maps.google.com/?q=Street+23,Agouza,Cairo"
  },
  {
      id: 133,
      name: "Dr. Nour El Din",
      specialty: "Gynecologist",
      address: "Street 24, Agouza, Cairo, Egypt",
      phone: "01012345083",
      fees: 400,
      image: "../assets/d1.jpeg",
      mapLink: "https://maps.google.com/?q=Street+24,Agouza,Cairo"
  },
  {
      id: 134,
      name: "Dr. Ahmed Gamal",
      specialty: "Gynecologist",
      address: "Street 25, Agouza, Cairo, Egypt",
      phone: "01012345084",
      fees: 400,
      image: "../assets/d1.jpeg",
      mapLink: "https://maps.google.com/?q=Street+25,Agouza,Cairo"
  },
  {
      id: 135,
      name: "Dr. Omar Salem",
      specialty: "Gynecologist",
      address: "Street 26, Agouza, Cairo, Egypt",
      phone: "01012345085",
      fees: 400,
      image: "../assets/d1.jpeg",
      mapLink: "https://maps.google.com/?q=Street+26,Agouza,Cairo"
  },
  {
      id: 136,
      name: "Dr. Karim Mostafa",
      specialty: "Hematologist",
      address: "Street 27, Agouza, Cairo, Egypt",
      phone: "01012345086",
      fees: 400,
      image: "../assets/d1.jpeg",
      mapLink: "https://maps.google.com/?q=Street+27,Agouza,Cairo"
  },
  {
      id: 137,
      name: "Dr. Aya Zaki",
      specialty: "Hematologist",
      address: "Street 28, Agouza, Cairo, Egypt",
      phone: "01012345087",
      fees: 400,
      image: "../assets/d1.jpeg",
      mapLink: "https://maps.google.com/?q=Street+28,Agouza,Cairo"
  },
  {
      id: 138,
      name: "Dr. Nour Ahmed",
      specialty: "Hematologist",
      address: "Street 29, Agouza, Cairo, Egypt",
      phone: "01012345088",
      fees: 400,
      image: "../assets/d1.jpeg",
      mapLink: "https://maps.google.com/?q=Street+29,Agouza,Cairo"
  },
  {
      id: 139,
      name: "Dr. Layla Hassan",
      specialty: "Nephrologist",
      address: "Street 30, Agouza, Cairo, Egypt",
      phone: "01012345089",
      fees: 450,
      image: "../assets/d1.jpeg",
      mapLink: "https://maps.google.com/?q=Street+30,Agouza,Cairo"
  },
  {
      id: 140,
      name: "Dr. Sami Fathy",
      specialty: "Nephrologist",
      address: "Street 31, Agouza, Cairo, Egypt",
      phone: "01012345090",
      fees: 450,
      image: "../assets/d1.jpeg",
      mapLink: "https://maps.google.com/?q=Street+31,Agouza,Cairo"
  },
  {
      id: 141,
      name: "Dr. Hala Khaled",
      specialty: "Nephrologist",
      address: "Street 32, Agouza, Cairo, Egypt",
      phone: "01012345091",
      fees: 450,
      image: "../assets/d1.jpeg",
      mapLink: "https://maps.google.com/?q=Street+32,Agouza,Cairo"
  },
  {
      id: 142,
      name: "Dr. Tarek Youssef",
      specialty: "Neurologist",
      address: "Street 33, Agouza, Cairo, Egypt",
      phone: "01012345092",
      fees: 500,
      image: "../assets/d1.jpeg",
      mapLink: "https://maps.google.com/?q=Street+33,Agouza,Cairo"
  },
  {
      id: 143,
      name: "Dr. Mona Adel",
      specialty: "Neurologist",
      address: "Street 34, Agouza, Cairo, Egypt",
      phone: "01012345093",
      fees: 500,
      image: "../assets/d1.jpeg",
      mapLink: "https://maps.google.com/?q=Street+34,Agouza,Cairo"
  },
  {
      id: 144,
      name: "Dr. Reem Tarek",
      specialty: "Neurologist",
      address: "Street 35, Agouza, Cairo, Egypt",
      phone: "01012345094",
      fees: 500,
      image: "../assets/d1.jpeg",
      mapLink: "https://maps.google.com/?q=Street+35,Agouza,Cairo"
  },
  {
      id: 145,
      name: "Dr. Khaled Samir",
      specialty: "Oncologist",
      address: "Street 36, Agouza, Cairo, Egypt",
      phone: "01012345095",
      fees: 500,
      image: "../assets/d1.jpeg",
      mapLink: "https://maps.google.com/?q=Street+36,Agouza,Cairo"
  },
  {
      id: 146,
      name: "Dr. Nada Emad",
      specialty: "Oncologist",
      address: "Street 37, Agouza, Cairo, Egypt",
      phone: "01012345096",
      fees: 500,
      image: "../assets/d1.jpeg",
      mapLink: "https://maps.google.com/?q=Street+37,Agouza,Cairo"
  },
  {
      id: 147,
      name: "Dr. Hossam Nour",
      specialty: "Oncologist",
      address: "Street 38, Agouza, Cairo, Egypt",
      phone: "01012345097",
      fees: 500,
      image: "../assets/d1.jpeg",
      mapLink: "https://maps.google.com/?q=Street+38,Agouza,Cairo"
  },
  {
      id: 148,
      name: "Dr. Shaimaa Ali",
      specialty: "Ophthalmologist",
      address: "Street 39, Agouza, Cairo, Egypt",
      phone: "01012345098",
      fees: 400,
      image: "../assets/d1.jpeg",
      mapLink: "https://maps.google.com/?q=Street+39,Agouza,Cairo"
  },
  {
      id: 149,
      name: "Dr. Wael Fathy",
      specialty: "Ophthalmologist",
      address: "Street 40, Agouza, Cairo, Egypt",
      phone: "01012345099",
      fees: 400,
      image: "../assets/d1.jpeg",
      mapLink: "https://maps.google.com/?q=Street+40,Agouza,Cairo"
  },
  {
      id: 150,
      name: "Dr. Amgad Salem",
      specialty: "Ophthalmologist",
      address: "Street 41, Agouza, Cairo, Egypt",
      phone: "01012345100",
      fees: 400,
      image: "../assets/d1.jpeg",
      mapLink: "https://maps.google.com/?q=Street+41,Agouza,Cairo"
  },
  {
      id: 151,
      name: "Dr. Nourhan Tarek",
      specialty: "Orthopedic",
      address: "Street 42, Agouza, Cairo, Egypt",
      phone: "01012345101",
      fees: 300,
      image: "../assets/d1.jpeg",
      mapLink: "https://maps.google.com/?q=Street+42,Agouza,Cairo"
  },
  {
      id: 152,
      name: "Dr. Sameh Youssef",
      specialty: "Orthopedic",
      address: "Street 43, Agouza, Cairo, Egypt",
      phone: "01012345102",
      fees: 300,
      image: "../assets/d1.jpeg",
      mapLink: "https://maps.google.com/?q=Street+43,Agouza,Cairo"
  },
  {
      id: 153,
      name: "Dr. Maha Khaled",
      specialty: "Orthopedic",
      address: "Street 44, Agouza, Cairo, Egypt",
      phone: "01012345103",
      fees: 300,
      image: "../assets/d1.jpeg",
      mapLink: "https://maps.google.com/?q=Street+44,Agouza,Cairo"
  },
  {
      id: 154,
      name: "Dr. Hagar Sami",
      specialty: "Pediatrician",
      address: "Street 45, Agouza, Cairo, Egypt",
      phone: "01012345104",
      fees: 250,
      image: "../assets/d1.jpeg",
      mapLink: "https://maps.google.com/?q=Street+45,Agouza,Cairo"
  },
  {
      id: 155,
      name: "Dr. Tamer Adel",
      specialty: "Pediatrician",
      address: "Street 46, Agouza, Cairo, Egypt",
      phone: "01012345105",
      fees: 250,
      image: "../assets/d1.jpeg",
      mapLink: "https://maps.google.com/?q=Street+46,Agouza,Cairo"
  },
  {
      id: 156,
      name: "Dr. Zeinab Mostafa",
      specialty: "Pediatrician",
      address: "Street 47, Agouza, Cairo, Egypt",
      phone: "01012345106",
      fees: 250,
      image: "../assets/d1.jpeg",
      mapLink: "https://maps.google.com/?q=Street+47,Agouza,Cairo"
  },
  {
      id: 157,
      name: "Dr. Nour El Din",
      specialty: "Psychiatrist",
      address: "Street 48, Agouza, Cairo, Egypt",
      phone: "01012345107",
      fees: 500,
      image: "../assets/d1.jpeg",
      mapLink: "https://maps.google.com/?q=Street+48,Agouza,Cairo"
  },
  {
      id: 158,
      name: "Dr. Ahmed Gamal",
      specialty: "Psychiatrist",
      address: "Street 49, Agouza, Cairo, Egypt",
      phone: "01012345108",
      fees: 500,
      image: "../assets/d1.jpeg",
      mapLink: "https://maps.google.com/?q=Street+49,Agouza,Cairo"
  },
  {
      id: 159,
      name: "Dr. Omar Salem",
      specialty: "Psychiatrist",
      address: "Street 50, Agouza, Cairo, Egypt",
      phone: "01012345109",
      fees: 500,
      image: "../assets/d1.jpeg",
      mapLink: "https://maps.google.com/?q=Street+50,Agouza,Cairo"
  },
  {
      id: 160,
      name: "Dr. Karim Mostafa",
      specialty: "Pulmonologist",
      address: "Street 51, Agouza, Cairo, Egypt",
      phone: "01012345110",
      fees: 350,
      image: "../assets/d1.jpeg",
      mapLink: "https://maps.google.com/?q=Street+51,Agouza,Cairo"
  },
  {
      id: 161,
      name: "Dr. Aya Zaki",
      specialty: "Pulmonologist",
      address: "Street 52, Agouza, Cairo, Egypt",
      phone: "01012345111",
      fees: 350,
      image: "../assets/d1.jpeg",
      mapLink: "https://maps.google.com/?q=Street+52,Agouza,Cairo"
  },
  {
      id: 162,
      name: "Dr. Nour Ahmed",
      specialty: "Pulmonologist",
      address: "Street 53, Agouza, Cairo, Egypt",
      phone: "01012345112",
      fees: 350,
      image: "../assets/d1.jpeg",
      mapLink: "https://maps.google.com/?q=Street+53,Agouza,Cairo"
  },
  {
      id: 163,
      name: "Dr. Layla Hassan",
      specialty: "Rheumatologist",
      address: "Street 54, Agouza, Cairo, Egypt",
      phone: "01012345113",
      fees: 400,
      image: "../assets/d1.jpeg",
      mapLink: "https://maps.google.com/?q=Street+54,Agouza,Cairo"
  },
  {
      id: 164,
      name: "Dr. Sami Fathy",
      specialty: "Rheumatologist",
      address: "Street 55, Agouza, Cairo, Egypt",
      phone: "01012345114",
      fees: 400,
      image: "../assets/d1.jpeg",
      mapLink: "https://maps.google.com/?q=Street+55,Agouza,Cairo"
  },
  {
    id: 164,
    name: "Dr. Sami Fathy",
    specialty: "Rheumatologist",
    address: "Street 55, Agouza, Cairo, Egypt",
    phone: "01012345114",
    fees: 400,
    image: "../assets/d1.jpeg",
    mapLink: "https://maps.google.com/?q=Street+55,Agouza,Cairo"
},
{
    id: 165,
    name: "Dr. Hala Khaled",
    specialty: "Rheumatologist",
    address: "Street 56, Agouza, Cairo, Egypt",
    phone: "01012345115",
    fees: 400,
    image: "../assets/d1.jpeg",
    mapLink: "https://maps.google.com/?q=Street+56,Agouza,Cairo"
},
{
    id: 166,
    name: "Dr. Tarek Youssef",
    specialty: "Urologist",
    address: "Street 57, Agouza, Cairo, Egypt",
    phone: "01012345116",
    fees: 350,
    image: "../assets/d1.jpeg",
    mapLink: "https://maps.google.com/?q=Street+57,Agouza,Cairo"
},
{
    id: 167,
    name: "Dr. Mona Adel",
    specialty: "Urologist",
    address: "Street 58, Agouza, Cairo, Egypt",
    phone: "01012345117",
    fees: 350,
    image: "../assets/d1.jpeg",
    mapLink: "https://maps.google.com/?q=Street+58,Agouza,Cairo"
},
{
    id: 168,
    name: "Dr. Reem Tarek",
    specialty: "Urologist",
    address: "Street 59, Agouza, Cairo, Egypt",
    phone: "01012345118",
    fees: 350,
    image: "../assets/d1.jpeg",
    mapLink: "https://maps.google.com/?q=Street+59,Agouza,Cairo"
},
// Dokki Sample (first 5 specialties)
{
    id: 169,
    name: "Dr. Khaled Samir",
    specialty: "Allergist",
    address: "Street 1, Dokki, Cairo, Egypt",
    phone: "01012345119",
    fees: 350,
    image: "../assets/d1.jpeg",
    mapLink: "https://maps.google.com/?q=Street+1,Dokki,Cairo"
},
{
    id: 170,
    name: "Dr. Nada Emad",
    specialty: "Allergist",
    address: "Street 2, Dokki, Cairo, Egypt",
    phone: "01012345120",
    fees: 350,
    image: "../assets/d1.jpeg",
    mapLink: "https://maps.google.com/?q=Street+2,Dokki,Cairo"
},
{
    id: 171,
    name: "Dr. Hossam Nour",
    specialty: "Allergist",
    address: "Street 3, Dokki, Cairo, Egypt",
    phone: "01012345121",
    fees: 350,
    image: "../assets/d1.jpeg",
    mapLink: "https://maps.google.com/?q=Street+3,Dokki,Cairo"
},
{
    id: 172,
    name: "Dr. Shaimaa Ali",
    specialty: "Cardiologist",
    address: "Street 4, Dokki, Cairo, Egypt",
    phone: "01012345122",
    fees: 450,
    image: "../assets/d1.jpeg",
    mapLink: "https://maps.google.com/?q=Street+4,Dokki,Cairo"
},
{
    id: 173,
    name: "Dr. Wael Fathy",
    specialty: "Cardiologist",
    address: "Street 5, Dokki, Cairo, Egypt",
    phone: "01012345123",
    fees: 450,
    image: "../assets/d1.jpeg",
    mapLink: "https://maps.google.com/?q=Street+5,Dokki,Cairo"
},
{
    id: 174,
    name: "Dr. Amgad Salem",
    specialty: "Cardiologist",
    address: "Street 6, Dokki, Cairo, Egypt",
    phone: "01012345124",
    fees: 450,
    image: "../assets/d1.jpeg",
    mapLink: "https://maps.google.com/?q=Street+6,Dokki,Cairo"
},
{
    id: 175,
    name: "Dr. Nourhan Tarek",
    specialty: "Dentist",
    address: "Street 7, Dokki, Cairo, Egypt",
    phone: "01012345125",
    fees: 300,
    image: "../assets/d1.jpeg",
    mapLink: "https://maps.google.com/?q=Street+7,Dokki,Cairo"
},
{
    id: 176,
    name: "Dr. Sameh Youssef",
    specialty: "Dentist",
    address: "Street 8, Dokki, Cairo, Egypt",
    phone: "01012345126",
    fees: 300,
    image: "../assets/d1.jpeg",
    mapLink: "https://maps.google.com/?q=Street+8,Dokki,Cairo"
},
{
    id: 177,
    name: "Dr. Maha Khaled",
    specialty: "Dentist",
    address: "Street 9, Dokki, Cairo, Egypt",
    phone: "01012345127",
    fees: 300,
    image: "../assets/d1.jpeg",
    mapLink: "https://maps.google.com/?q=Street+9,Dokki,Cairo"
},
{
    id: 178,
    name: "Dr. Ali Hamed",
    specialty: "Dermatologist",
    address: "Street 10, Dokki, Cairo, Egypt",
    phone: "01012345128",
    fees: 400,
    image: "../assets/d1.jpeg",
    mapLink: "https://maps.google.com/?q=Street+10,Dokki,Cairo"
},
{
    id: 179,
    name: "Dr. Hagar Sami",
    specialty: "Dermatologist",
    address: "Street 11, Dokki, Cairo, Egypt",
    phone: "01012345129",
    fees: 400,
    image: "../assets/d1.jpeg",
    mapLink: "https://maps.google.com/?q=Street+11,Dokki,Cairo"
},
{
    id: 180,
    name: "Dr. Tamer Adel",
    specialty: "Dermatologist",
    address: "Street 12, Dokki, Cairo, Egypt",
    phone: "01012345130",
    fees: 400,
    image: "../assets/d1.jpeg",
    mapLink: "https://maps.google.com/?q=Street+12,Dokki,Cairo"
},
{
    id: 34,
    name: "Dr. Reem Tarek",
    specialty: "Endocrinologist",
    address: "El Tahrir St, Dokki, Cairo, Egypt",
    phone: "01034567890",
    fees: 400,
    image: "../assets/d1.jpeg",
    mapLink: "https://maps.google.com/?q=El+Tahrir+St,Dokki,Cairo"
},
{
    id: 181,
    name: "Dr. Zeinab Mostafa",
    specialty: "Endocrinologist",
    address: "Street 13, Dokki, Cairo, Egypt",
    phone: "01012345131",
    fees: 400,
    image: "../assets/d1.jpeg",
    mapLink: "https://maps.google.com/?q=Street+13,Dokki,Cairo"
},
{
    id: 182,
    name: "Dr. Nour El Din",
    specialty: "Endocrinologist",
    address: "Street 14, Dokki, Cairo, Egypt",
    phone: "01012345132",
    fees: 400,
    image: "../assets/d1.jpeg",
    mapLink: "https://maps.google.com/?q=Street+14,Dokki,Cairo"
},
{
  id: 182,
  name: "Dr. Nour El Din",
  specialty: "Endocrinologist",
  address: "Street 14, Dokki, Cairo, Egypt",
  phone: "01012345132",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+14,Dokki,Cairo"
},
{
  id: 183,
  name: "Dr. Ahmed Gamal",
  specialty: "ENT",
  address: "Street 15, Dokki, Cairo, Egypt",
  phone: "01012345133",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+15,Dokki,Cairo"
},
{
  id: 184,
  name: "Dr. Karim Mostafa",
  specialty: "ENT",
  address: "Street 16, Dokki, Cairo, Egypt",
  phone: "01012345134",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+16,Dokki,Cairo"
},
{
  id: 185,
  name: "Dr. Aya Zaki",
  specialty: "ENT",
  address: "Street 17, Dokki, Cairo, Egypt",
  phone: "01012345135",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+17,Dokki,Cairo"
},
{
  id: 186,
  name: "Dr. Omar Salem",
  specialty: "General Practitioner",
  address: "Street 18, Dokki, Cairo, Egypt",
  phone: "01012345136",
  fees: 200,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+18,Dokki,Cairo"
},
{
  id: 187,
  name: "Dr. Nour Ahmed",
  specialty: "General Practitioner",
  address: "Street 19, Dokki, Cairo, Egypt",
  phone: "01012345137",
  fees: 200,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+19,Dokki,Cairo"
},
{
  id: 10,
  name: "Dr. Mona El Shazly",
  specialty: "General Practitioner",
  address: "Sunset Blvd, Dokki, Cairo, Egypt",
  phone: "01878789999",
  fees: 200,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Sunset+Blvd,Dokki,Cairo"
},
{
  id: 188,
  name: "Dr. Layla Hassan",
  specialty: "Gastroenterologist",
  address: "Street 20, Dokki, Cairo, Egypt",
  phone: "01012345138",
  fees: 450,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+20,Dokki,Cairo"
},
{
  id: 189,
  name: "Dr. Sami Fathy",
  specialty: "Gastroenterologist",
  address: "Street 21, Dokki, Cairo, Egypt",
  phone: "01012345139",
  fees: 450,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+21,Dokki,Cairo"
},
{
  id: 13,
  name: "Dr. Mahmoud Ezzat",
  specialty: "Gastroenterologist",
  address: "El Tahrir St, Dokki, Cairo, Egypt",
  phone: "01098765432",
  fees: 450,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=El+Tahrir+St,Dokki,Cairo"
},
{
  id: 190,
  name: "Dr. Hala Khaled",
  specialty: "Gynecologist",
  address: "Street 22, Dokki, Cairo, Egypt",
  phone: "01012345140",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+22,Dokki,Cairo"
},
{
  id: 191,
  name: "Dr. Tarek Youssef",
  specialty: "Gynecologist",
  address: "Street 23, Dokki, Cairo, Egypt",
  phone: "01012345141",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+23,Dokki,Cairo"
},
{
  id: 192,
  name: "Dr. Mona Adel",
  specialty: "Gynecologist",
  address: "Street 24, Dokki, Cairo, Egypt",
  phone: "01012345142",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+24,Dokki,Cairo"
},
{
  id: 193,
  name: "Dr. Reem Tarek",
  specialty: "Hematologist",
  address: "Street 25, Dokki, Cairo, Egypt",
  phone: "01012345143",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+25,Dokki,Cairo"
},
{
  id: 194,
  name: "Dr. Khaled Samir",
  specialty: "Hematologist",
  address: "Street 26, Dokki, Cairo, Egypt",
  phone: "01012345144",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+26,Dokki,Cairo"
},
{
  id: 195,
  name: "Dr. Nada Emad",
  specialty: "Hematologist",
  address: "Street 27, Dokki, Cairo, Egypt",
  phone: "01012345145",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+27,Dokki,Cairo"
},
{
  id: 196,
  name: "Dr. Hossam Nour",
  specialty: "Nephrologist",
  address: "Street 28, Dokki, Cairo, Egypt",
  phone: "01012345146",
  fees: 450,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+28,Dokki,Cairo"
},
{
  id: 197,
  name: "Dr. Shaimaa Ali",
  specialty: "Nephrologist",
  address: "Street 29, Dokki, Cairo, Egypt",
  phone: "01012345147",
  fees: 450,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+29,Dokki,Cairo"
},
{
  id: 198,
  name: "Dr. Wael Fathy",
  specialty: "Nephrologist",
  address: "Street 30, Dokki, Cairo, Egypt",
  phone: "01012345148",
  fees: 450,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+30,Dokki,Cairo"
},
{
  id: 199,
  name: "Dr. Amgad Salem",
  specialty: "Neurologist",
  address: "Street 31, Dokki, Cairo, Egypt",
  phone: "01012345149",
  fees: 500,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+31,Dokki,Cairo"
},
{
  id: 200,
  name: "Dr. Nourhan Tarek",
  specialty: "Neurologist",
  address: "Street 32, Dokki, Cairo, Egypt",
  phone: "01012345150",
  fees: 500,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+32,Dokki,Cairo"
},
{
  id: 201,
  name: "Dr. Sameh Youssef",
  specialty: "Neurologist",
  address: "Street 33, Dokki, Cairo, Egypt",
  phone: "01012345151",
  fees: 500,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+33,Dokki,Cairo"
},
{
  id: 202,
  name: "Dr. Maha Khaled",
  specialty: "Oncologist",
  address: "Street 34, Dokki, Cairo, Egypt",
  phone: "01012345152",
  fees: 500,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+34,Dokki,Cairo"
},
{
  id: 203,
  name: "Dr. Ali Hamed",
  specialty: "Oncologist",
  address: "Street 35, Dokki, Cairo, Egypt",
  phone: "01012345153",
  fees: 500,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+35,Dokki,Cairo"
},
{
  id: 204,
  name: "Dr. Hagar Sami",
  specialty: "Oncologist",
  address: "Street 36, Dokki, Cairo, Egypt",
  phone: "01012345154",
  fees: 500,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+36,Dokki,Cairo"
},
{
  id: 205,
  name: "Dr. Tamer Adel",
  specialty: "Ophthalmologist",
  address: "Street 37, Dokki, Cairo, Egypt",
  phone: "01012345155",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+37,Dokki,Cairo"
},
{
  id: 206,
  name: "Dr. Zeinab Mostafa",
  specialty: "Ophthalmologist",
  address: "Street 38, Dokki, Cairo, Egypt",
  phone: "01012345156",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+38,Dokki,Cairo"
},
{
  id: 207,
  name: "Dr. Nour El Din",
  specialty: "Ophthalmologist",
  address: "Street 39, Dokki, Cairo, Egypt",
  phone: "01012345157",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+39,Dokki,Cairo"
},
{
  id: 208,
  name: "Dr. Ahmed Gamal",
  specialty: "Orthopedic",
  address: "Street 40, Dokki, Cairo, Egypt",
  phone: "01012345158",
  fees: 300,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+40,Dokki,Cairo"
},
{
  id: 209,
  name: "Dr. Karim Mostafa",
  specialty: "Orthopedic",
  address: "Street 41, Dokki, Cairo, Egypt",
  phone: "01012345159",
  fees: 300,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+41,Dokki,Cairo"
},
{
  id: 210,
  name: "Dr. Aya Zaki",
  specialty: "Orthopedic",
  address: "Street 42, Dokki, Cairo, Egypt",
  phone: "01012345160",
  fees: 300,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+42,Dokki,Cairo"
},
{
  id: 211,
  name: "Dr. Omar Salem",
  specialty: "Pediatrician",
  address: "Street 43, Dokki, Cairo, Egypt",
  phone: "01012345161",
  fees: 250,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+43,Dokki,Cairo"
},
{
  id: 212,
  name: "Dr. Nour Ahmed",
  specialty: "Pediatrician",
  address: "Street 44, Dokki, Cairo, Egypt",
  phone: "01012345162",
  fees: 250,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+44,Dokki,Cairo"
},
{
  id: 213,
  name: "Dr. Layla Hassan",
  specialty: "Pediatrician",
  address: "Street 45, Dokki, Cairo, Egypt",
  phone: "01012345163",
  fees: 250,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+45,Dokki,Cairo"
},
{
  id: 214,
  name: "Dr. Sami Fathy",
  specialty: "Psychiatrist",
  address: "Street 46, Dokki, Cairo, Egypt",
  phone: "01012345164",
  fees: 500,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+46,Dokki,Cairo"
},
{
  id: 215,
  name: "Dr. Hala Khaled",
  specialty: "Psychiatrist",
  address: "Street 47, Dokki, Cairo, Egypt",
  phone: "01012345165",
  fees: 500,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+47,Dokki,Cairo"
},
{
  id: 216,
  name: "Dr. Tarek Youssef",
  specialty: "Psychiatrist",
  address: "Street 48, Dokki, Cairo, Egypt",
  phone: "01012345166",
  fees: 500,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+48,Dokki,Cairo"
},
{
  id: 217,
  name: "Dr. Mona Adel",
  specialty: "Pulmonologist",
  address: "Street 49, Dokki, Cairo, Egypt",
  phone: "01012345167",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+49,Dokki,Cairo"
},
{
  id: 218,
  name: "Dr. Reem Tarek",
  specialty: "Pulmonologist",
  address: "Street 50, Dokki, Cairo, Egypt",
  phone: "01012345168",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+50,Dokki,Cairo"
},
{
  id: 219,
  name: "Dr. Khaled Samir",
  specialty: "Pulmonologist",
  address: "Street 51, Dokki, Cairo, Egypt",
  phone: "01012345169",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+51,Dokki,Cairo"
},
{
  id: 220,
  name: "Dr. Nada Emad",
  specialty: "Rheumatologist",
  address: "Street 52, Dokki, Cairo, Egypt",
  phone: "01012345170",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+52,Dokki,Cairo"
},
{
  id: 221,
  name: "Dr. Hossam Nour",
  specialty: "Rheumatologist",
  address: "Street 53, Dokki, Cairo, Egypt",
  phone: "01012345171",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+53,Dokki,Cairo"
},
{
  id: 222,
  name: "Dr. Shaimaa Ali",
  specialty: "Rheumatologist",
  address: "Street 54, Dokki, Cairo, Egypt",
  phone: "01012345172",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+54,Dokki,Cairo"
},
{
  id: 223,
  name: "Dr. Wael Fathy",
  specialty: "Urologist",
  address: "Street 55, Dokki, Cairo, Egypt",
  phone: "01012345173",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+55,Dokki,Cairo"
},
{
  id: 224,
  name: "Dr. Amgad Salem",
  specialty: "Urologist",
  address: "Street 56, Dokki, Cairo, Egypt",
  phone: "01012345174",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+56,Dokki,Cairo"
},
{
  id: 225,
  name: "Dr. Nourhan Tarek",
  specialty: "Urologist",
  address: "Street 57, Dokki, Cairo, Egypt",
  phone: "01012345175",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+57,Dokki,Cairo"
},
// Downtown Sample (first 5 specialties)
{
  id: 226,
  name: "Dr. Sameh Youssef",
  specialty: "Allergist",
  address: "Street 1, Downtown, Cairo, Egypt",
  phone: "01012345176",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+1,Downtown,Cairo"
},
{
  id: 227,
  name: "Dr. Maha Khaled",
  specialty: "Allergist",
  address: "Street 2, Downtown, Cairo, Egypt",
  phone: "01012345177",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+2,Downtown,Cairo"
},
{
  id: 228,
  name: "Dr. Ali Hamed",
  specialty: "Allergist",
  address: "Street 3, Downtown, Cairo, Egypt",
  phone: "01012345178",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+3,Downtown,Cairo"
},
{
  id: 229,
  name: "Dr. Hagar Sami",
  specialty: "Cardiologist",
  address: "Street 4, Downtown, Cairo, Egypt",
  phone: "01012345179",
  fees: 450,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+4,Downtown,Cairo"
},
{
  id: 230,
  name: "Dr. Tamer Adel",
  specialty: "Cardiologist",
  address: "Street 5, Downtown, Cairo, Egypt",
  phone: "01012345180",
  fees: 450,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+5,Downtown,Cairo"
},
{
  id: 231,
  name: "Dr. Zeinab Mostafa",
  specialty: "Cardiologist",
  address: "Street 6, Downtown, Cairo, Egypt",
  phone: "01012345181",
  fees: 450,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+6,Downtown,Cairo"
},
{
  id: 232,
  name: "Dr. Nour El Din",
  specialty: "Dentist",
  address: "Street 7, Downtown, Cairo, Egypt",
  phone: "01012345182",
  fees: 300,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+7,Downtown,Cairo"
},
{
  id: 233,
  name: "Dr. Ahmed Gamal",
  specialty: "Dentist",
  address: "Street 8, Downtown, Cairo, Egypt",
  phone: "01012345183",
  fees: 300,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+8,Downtown,Cairo"
},
{
  id: 234,
  name: "Dr. Karim Mostafa",
  specialty: "Dentist",
  address: "Street 9, Downtown, Cairo, Egypt",
  phone: "01012345184",
  fees: 300,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+9,Downtown,Cairo"
},
{
  id: 235,
  name: "Dr. Aya Zaki",
  specialty: "Dermatologist",
  address: "Street 10, Downtown, Cairo, Egypt",
  phone: "01012345185",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+10,Downtown,Cairo"
},
{
  id: 236,
  name: "Dr. Omar Salem",
  specialty: "Dermatologist",
  address: "Street 11, Downtown, Cairo, Egypt",
  phone: "01012345186",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+11,Downtown,Cairo"
},
{
  id: 237,
  name: "Dr. Nour Ahmed",
  specialty: "Dermatologist",
  address: "Street 12, Downtown, Cairo, Egypt",
  phone: "01012345187",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+12,Downtown,Cairo"
},
{
  id: 238,
  name: "Dr. Layla Hassan",
  specialty: "Endocrinologist",
  address: "Street 13, Downtown, Cairo, Egypt",
  phone: "01012345188",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+13,Downtown,Cairo"
},
{
  id: 239,
  name: "Dr. Sami Fathy",
  specialty: "Endocrinologist",
  address: "Street 14, Downtown, Cairo, Egypt",
  phone: "01012345189",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+14,Downtown,Cairo"
},
{
  id: 240,
  name: "Dr. Hala Khaled",
  specialty: "Endocrinologist",
  address: "Street 15, Downtown, Cairo, Egypt",
  phone: "01012345190",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+15,Downtown,Cairo"
},
{
  id: 241,
  name: "Dr. Tarek Youssef",
  specialty: "ENT",
  address: "Street 16, Downtown, Cairo, Egypt",
  phone: "01012345191",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+16,Downtown,Cairo"
},
{
  id: 242,
  name: "Dr. Mona Adel",
  specialty: "ENT",
  address: "Street 17, Downtown, Cairo, Egypt",
  phone: "01012345192",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+17,Downtown,Cairo"
},
{
  id: 243,
  name: "Dr. Reem Tarek",
  specialty: "ENT",
  address: "Street 18, Downtown, Cairo, Egypt",
  phone: "01012345193",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+18,Downtown,Cairo"
},
{
  id: 244,
  name: "Dr. Khaled Samir",
  specialty: "Gastroenterologist",
  address: "Street 19, Downtown, Cairo, Egypt",
  phone: "01012345194",
  fees: 450,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+19,Downtown,Cairo"
},
{
  id: 245,
  name: "Dr. Nada Emad",
  specialty: "Gastroenterologist",
  address: "Street 20, Downtown, Cairo, Egypt",
  phone: "01012345195",
  fees: 450,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+20,Downtown,Cairo"
},
{
  id: 246,
  name: "Dr. Hossam Nour",
  specialty: "Gastroenterologist",
  address: "Street 21, Downtown, Cairo, Egypt",
  phone: "01012345196",
  fees: 450,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+21,Downtown,Cairo"
},
{
  id: 247,
  name: "Dr. Shaimaa Ali",
  specialty: "General Practitioner",
  address: "Street 22, Downtown, Cairo, Egypt",
  phone: "01012345197",
  fees: 200,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+22,Downtown,Cairo"
},
{
  id: 248,
  name: "Dr. Wael Fathy",
  specialty: "General Practitioner",
  address: "Street 23, Downtown, Cairo, Egypt",
  phone: "01012345198",
  fees: 200,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+23,Downtown,Cairo"
},
{
  id: 249,
  name: "Dr. Amgad Salem",
  specialty: "General Practitioner",
  address: "Street 24, Downtown, Cairo, Egypt",
  phone: "01012345199",
  fees: 200,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+24,Downtown,Cairo"
},
{
  id: 250,
  name: "Dr. Nourhan Tarek",
  specialty: "Gynecologist",
  address: "Street 25, Downtown, Cairo, Egypt",
  phone: "01012345200",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+25,Downtown,Cairo"
},
{
  id: 251,
  name: "Dr. Sameh Youssef",
  specialty: "Gynecologist",
  address: "Street 26, Downtown, Cairo, Egypt",
  phone: "01012345201",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+26,Downtown,Cairo"
},
{
  id: 252,
  name: "Dr. Maha Khaled",
  specialty: "Gynecologist",
  address: "Street 27, Downtown, Cairo, Egypt",
  phone: "01012345202",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+27,Downtown,Cairo"
},
{
  id: 253,
  name: "Dr. Ali Hamed",
  specialty: "Hematologist",
  address: "Street 28, Downtown, Cairo, Egypt",
  phone: "01012345203",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+28,Downtown,Cairo"
},
{
  id: 254,
  name: "Dr. Hagar Sami",
  specialty: "Hematologist",
  address: "Street 29, Downtown, Cairo, Egypt",
  phone: "01012345204",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+29,Downtown,Cairo"
},
{
  id: 255,
  name: "Dr. Tamer Adel",
  specialty: "Hematologist",
  address: "Street 30, Downtown, Cairo, Egypt",
  phone: "01012345205",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+30,Downtown,Cairo"
},
{
  id: 256,
  name: "Dr. Zeinab Mostafa",
  specialty: "Nephrologist",
  address: "Street 31, Downtown, Cairo, Egypt",
  phone: "01012345206",
  fees: 450,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+31,Downtown,Cairo"
},
{
  id: 257,
  name: "Dr. Nour El Din",
  specialty: "Nephrologist",
  address: "Street 32, Downtown, Cairo, Egypt",
  phone: "01012345207",
  fees: 450,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+32,Downtown,Cairo"
},
{
  id: 258,
  name: "Dr. Ahmed Gamal",
  specialty: "Nephrologist",
  address: "Street 33, Downtown, Cairo, Egypt",
  phone: "01012345208",
  fees: 450,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+33,Downtown,Cairo"
},
{
  id: 259,
  name: "Dr. Karim Mostafa",
  specialty: "Neurologist",
  address: "Street 34, Downtown, Cairo, Egypt",
  phone: "01012345209",
  fees: 500,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+34,Downtown,Cairo"
},
{
  id: 260,
  name: "Dr. Aya Zaki",
  specialty: "Neurologist",
  address: "Street 35, Downtown, Cairo, Egypt",
  phone: "01012345210",
  fees: 500,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+35,Downtown,Cairo"
},
{
  id: 261,
  name: "Dr. Omar Salem",
  specialty: "Neurologist",
  address: "Street 36, Downtown, Cairo, Egypt",
  phone: "01012345211",
  fees: 500,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+36,Downtown,Cairo"
},
{
  id: 262,
  name: "Dr. Nour Ahmed",
  specialty: "Oncologist",
  address: "Street 37, Downtown, Cairo, Egypt",
  phone: "01012345212",
  fees: 500,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+37,Downtown,Cairo"
},
{
  id: 263,
  name: "Dr. Layla Hassan",
  specialty: "Oncologist",
  address: "Street 38, Downtown, Cairo, Egypt",
  phone: "01012345213",
  fees: 500,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+38,Downtown,Cairo"
},
{
  id: 264,
  name: "Dr. Sami Fathy",
  specialty: "Oncologist",
  address: "Street 39, Downtown, Cairo, Egypt",
  phone: "01012345214",
  fees: 500,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+39,Downtown,Cairo"
},
{
  id: 265,
  name: "Dr. Hala Khaled",
  specialty: "Ophthalmologist",
  address: "Street 40, Downtown, Cairo, Egypt",
  phone: "01012345215",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+40,Downtown,Cairo"
},
{
  id: 266,
  name: "Dr. Tarek Youssef",
  specialty: "Ophthalmologist",
  address: "Street 41, Downtown, Cairo, Egypt",
  phone: "01012345216",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+41,Downtown,Cairo"
},
{
  id: 267,
  name: "Dr. Mona Adel",
  specialty: "Ophthalmologist",
  address: "Street 42, Downtown, Cairo, Egypt",
  phone: "01012345217",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+42,Downtown,Cairo"
},
{
  id: 268,
  name: "Dr. Reem Tarek",
  specialty: "Orthopedic",
  address: "Street 43, Downtown, Cairo, Egypt",
  phone: "01012345218",
  fees: 300,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+43,Downtown,Cairo"
},
{
  id: 269,
  name: "Dr. Khaled Samir",
  specialty: "Orthopedic",
  address: "Street 44, Downtown, Cairo, Egypt",
  phone: "01012345219",
  fees: 300,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+44,Downtown,Cairo"
},
{
  id: 270,
  name: "Dr. Nada Emad",
  specialty: "Orthopedic",
  address: "Street 45, Downtown, Cairo, Egypt",
  phone: "01012345220",
  fees: 300,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+45,Downtown,Cairo"
},
{
  id: 271,
  name: "Dr. Hossam Nour",
  specialty: "Pediatrician",
  address: "Street 46, Downtown, Cairo, Egypt",
  phone: "01012345221",
  fees: 250,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+46,Downtown,Cairo"
},
{
  id: 272,
  name: "Dr. Shaimaa Ali",
  specialty: "Pediatrician",
  address: "Street 47, Downtown, Cairo, Egypt",
  phone: "01012345222",
  fees: 250,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+47,Downtown,Cairo"
},
{
  id: 273,
  name: "Dr. Wael Fathy",
  specialty: "Pediatrician",
  address: "Street 48, Downtown, Cairo, Egypt",
  phone: "01012345223",
  fees: 250,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+48,Downtown,Cairo"
},
{
  id: 22,
  name: "Dr. Zeinab Mostafa",
  specialty: "Psychiatrist",
  address: "Talaat Harb St, Downtown, Cairo, Egypt",
  phone: "01023456789",
  fees: 500,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Talaat+Harb+St,Downtown,Cairo"
},
{
  id: 274,
  name: "Dr. Amgad Salem",
  specialty: "Psychiatrist",
  address: "Street 49, Downtown, Cairo, Egypt",
  phone: "01012345224",
  fees: 500,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+49,Downtown,Cairo"
},
{
  id: 275,
  name: "Dr. Nourhan Tarek",
  specialty: "Psychiatrist",
  address: "Street 50, Downtown, Cairo, Egypt",
  phone: "01012345225",
  fees: 500,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+50,Downtown,Cairo"
},
{
  id: 276,
  name: "Dr. Sameh Youssef",
  specialty: "Pulmonologist",
  address: "Street 51, Downtown, Cairo, Egypt",
  phone: "01012345226",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+51,Downtown,Cairo"
},
{
  id: 277,
  name: "Dr. Maha Khaled",
  specialty: "Pulmonologist",
  address: "Street 52, Downtown, Cairo, Egypt",
  phone: "01012345227",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+52,Downtown,Cairo"
},
{
  id: 278,
  name: "Dr. Ali Hamed",
  specialty: "Pulmonologist",
  address: "Street 53, Downtown, Cairo, Egypt",
  phone: "01012345228",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+53,Downtown,Cairo"
},
{
  id: 279,
  name: "Dr. Hagar Sami",
  specialty: "Rheumatologist",
  address: "Street 54, Downtown, Cairo, Egypt",
  phone: "01012345229",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+54,Downtown,Cairo"
},
{
  id: 280,
  name: "Dr. Tamer Adel",
  specialty: "Rheumatologist",
  address: "Street 55, Downtown, Cairo, Egypt",
  phone: "01012345230",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+55,Downtown,Cairo"
},
{
  id: 281,
  name: "Dr. Zeinab Mostafa",
  specialty: "Rheumatologist",
  address: "Street 56, Downtown, Cairo, Egypt",
  phone: "01012345231",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+56,Downtown,Cairo"
},
{
  id: 282,
  name: "Dr. Nour El Din",
  specialty: "Urologist",
  address: "Street 57, Downtown, Cairo, Egypt",
  phone: "01012345232",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+57,Downtown,Cairo"
},
{
  id: 283,
  name: "Dr. Ahmed Gamal",
  specialty: "Urologist",
  address: "Street 58, Downtown, Cairo, Egypt",
  phone: "01012345233",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+58,Downtown,Cairo"
},
{
  id: 284,
  name: "Dr. Karim Mostafa",
  specialty: "Urologist",
  address: "Street 59, Downtown, Cairo, Egypt",
  phone: "01012345234",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+59,Downtown,Cairo"
},
// Garden City Sample (first 5 specialties)
{
  id: 285,
  name: "Dr. Aya Zaki",
  specialty: "Allergist",
  address: "Street 1, Garden City, Cairo, Egypt",
  phone: "01012345235",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+1,Garden+City,Cairo"
},
{
  id: 286,
  name: "Dr. Omar Salem",
  specialty: "Allergist",
  address: "Street 2, Garden City, Cairo, Egypt",
  phone: "01012345236",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+2,Garden+City,Cairo"
},
{
  id: 287,
  name: "Dr. Nour Ahmed",
  specialty: "Allergist",
  address: "Street 3, Garden City, Cairo, Egypt",
  phone: "01012345237",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+3,Garden+City,Cairo"
},
{
  id: 288,
  name: "Dr. Layla Hassan",
  specialty: "Cardiologist",
  address: "Street 4, Garden City, Cairo, Egypt",
  phone: "01012345238",
  fees: 450,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+4,Garden+City,Cairo"
},
{
  id: 289,
  name: "Dr. Sami Fathy",
  specialty: "Cardiologist",
  address: "Street 5, Garden City, Cairo, Egypt",
  phone: "01012345239",
  fees: 450,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+5,Garden+City,Cairo"
},
{
  id: 290,
  name: "Dr. Hala Khaled",
  specialty: "Cardiologist",
  address: "Street 6, Garden City, Cairo, Egypt",
  phone: "01012345240",
  fees: 450,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+6,Garden+City,Cairo"
},
{
  id: 291,
  name: "Dr. Tarek Youssef",
  specialty: "Dentist",
  address: "Street 7, Garden City, Cairo, Egypt",
  phone: "01012345241",
  fees: 300,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+7,Garden+City,Cairo"
},
{
  id: 292,
  name: "Dr. Mona Adel",
  specialty: "Dentist",
  address: "Street 8, Garden City, Cairo, Egypt",
  phone: "01012345242",
  fees: 300,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+8,Garden+City,Cairo"
},
{
  id: 293,
  name: "Dr. Reem Tarek",
  specialty: "Dentist",
  address: "Street 9, Garden City, Cairo, Egypt",
  phone: "01012345243",
  fees: 300,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+9,Garden+City,Cairo"
},
{
  id: 294,
  name: "Dr. Khaled Samir",
  specialty: "Dermatologist",
  address: "Street 10, Garden City, Cairo, Egypt",
  phone: "01012345244",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+10,Garden+City,Cairo"
},
{
  id: 295,
  name: "Dr. Nada Emad",
  specialty: "Dermatologist",
  address: "Street 11, Garden City, Cairo, Egypt",
  phone: "01012345245",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+11,Garden+City,Cairo"
},
{
  id: 296,
  name: "Dr. Hossam Nour",
  specialty: "Dermatologist",
  address: "Street 12, Garden City, Cairo, Egypt",
  phone: "01012345246",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+12,Garden+City,Cairo"
},
{
  id: 297,
  name: "Dr. Shaimaa Ali",
  specialty: "Endocrinologist",
  address: "Street 13, Garden City, Cairo, Egypt",
  phone: "01012345247",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+13,Garden+City,Cairo"
},
{
  id: 298,
  name: "Dr. Wael Fathy",
  specialty: "Endocrinologist",
  address: "Street 14, Garden City, Cairo, Egypt",
  phone: "01012345248",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+14,Garden+City,Cairo"
},
{
  id: 299,
  name: "Dr. Amgad Salem",
  specialty: "Endocrinologist",
  address: "Street 15, Garden City, Cairo, Egypt",
  phone: "01012345249",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+15,Garden+City,Cairo"
},
{
  id: 300,
  name: "Dr. Nourhan Tarek",
  specialty: "ENT",
  address: "Street 16, Garden City, Cairo, Egypt",
  phone: "01012345250",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+16,Garden+City,Cairo"
},
{
  id: 301,
  name: "Dr. Sameh Youssef",
  specialty: "ENT",
  address: "Street 17, Garden City, Cairo, Egypt",
  phone: "01012345251",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+17,Garden+City,Cairo"
},
{
  id: 302,
  name: "Dr. Maha Khaled",
  specialty: "ENT",
  address: "Street 18, Garden City, Cairo, Egypt",
  phone: "01012345252",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+18,Garden+City,Cairo"
},
{
  id: 303,
  name: "Dr. Ali Hamed",
  specialty: "Gastroenterologist",
  address: "Street 19, Garden City, Cairo, Egypt",
  phone: "01012345253",
  fees: 450,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+19,Garden+City,Cairo"
},
{
  id: 304,
  name: "Dr. Hagar Sami",
  specialty: "Gastroenterologist",
  address: "Street 20, Garden City, Cairo, Egypt",
  phone: "01012345254",
  fees: 450,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+20,Garden+City,Cairo"
},
{
  id: 305,
  name: "Dr. Tamer Adel",
  specialty: "Gastroenterologist",
  address: "Street 21, Garden City, Cairo, Egypt",
  phone: "01012345255",
  fees: 450,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+21,Garden+City,Cairo"
},
{
  id: 306,
  name: "Dr. Zeinab Mostafa",
  specialty: "General Practitioner",
  address: "Street 22, Garden City, Cairo, Egypt",
  phone: "01012345256",
  fees: 200,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+22,Garden+City,Cairo"
},
{
  id: 307,
  name: "Dr. Nour El Din",
  specialty: "General Practitioner",
  address: "Street 23, Garden City, Cairo, Egypt",
  phone: "01012345257",
  fees: 200,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+23,Garden+City,Cairo"
},
{
  id: 308,
  name: "Dr. Ahmed Gamal",
  specialty: "General Practitioner",
  address: "Street 24, Garden City, Cairo, Egypt",
  phone: "01012345258",
  fees: 200,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+24,Garden+City,Cairo"
},
{
  id: 309,
  name: "Dr. Karim Mostafa",
  specialty: "Gynecologist",
  address: "Street 25, Garden City, Cairo, Egypt",
  phone: "01012345259",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+25,Garden+City,Cairo"
},
{
  id: 310,
  name: "Dr. Aya Zaki",
  specialty: "Gynecologist",
  address: "Street 26, Garden City, Cairo, Egypt",
  phone: "01012345260",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+26,Garden+City,Cairo"
},
{
  id: 311,
  name: "Dr. Omar Salem",
  specialty: "Gynecologist",
  address: "Street 27, Garden City, Cairo, Egypt",
  phone: "01012345261",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+27,Garden+City,Cairo"
},
{
  id: 312,
  name: "Dr. Nour Ahmed",
  specialty: "Hematologist",
  address: "Street 28, Garden City, Cairo, Egypt",
  phone: "01012345262",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+28,Garden+City,Cairo"
},
{
  id: 313,
  name: "Dr. Layla Hassan",
  specialty: "Hematologist",
  address: "Street 29, Garden City, Cairo, Egypt",
  phone: "01012345263",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+29,Garden+City,Cairo"
},
{
  id: 314,
  name: "Dr. Sami Fathy",
  specialty: "Hematologist",
  address: "Street 30, Garden City, Cairo, Egypt",
  phone: "01012345264",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+30,Garden+City,Cairo"
},
{
  id: 315,
  name: "Dr. Hala Khaled",
  specialty: "Nephrologist",
  address: "Street 31, Garden City, Cairo, Egypt",
  phone: "01012345265",
  fees: 450,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+31,Garden+City,Cairo"
},
{
  id: 316,
  name: "Dr. Tarek Youssef",
  specialty: "Nephrologist",
  address: "Street 32, Garden City, Cairo, Egypt",
  phone: "01012345266",
  fees: 450,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+32,Garden+City,Cairo"
},
{
  id: 317,
  name: "Dr. Mona Adel",
  specialty: "Nephrologist",
  address: "Street 33, Garden City, Cairo, Egypt",
  phone: "01012345267",
  fees: 450,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+33,Garden+City,Cairo"
},
{
  id: 318,
  name: "Dr. Reem Tarek",
  specialty: "Neurologist",
  address: "Street 34, Garden City, Cairo, Egypt",
  phone: "01012345268",
  fees: 500,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+34,Garden+City,Cairo"
},
{
  id: 319,
  name: "Dr. Khaled Samir",
  specialty: "Neurologist",
  address: "Street 35, Garden City, Cairo, Egypt",
  phone: "01012345269",
  fees: 500,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+35,Garden+City,Cairo"
},
{
  id: 320,
  name: "Dr. Nada Emad",
  specialty: "Neurologist",
  address: "Street 36, Garden City, Cairo, Egypt",
  phone: "01012345270",
  fees: 500,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+36,Garden+City,Cairo"
},
{
  id: 321,
  name: "Dr. Hossam Nour",
  specialty: "Oncologist",
  address: "Street 37, Garden City, Cairo, Egypt",
  phone: "01012345271",
  fees: 500,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+37,Garden+City,Cairo"
},
{
  id: 322,
  name: "Dr. Shaimaa Ali",
  specialty: "Oncologist",
  address: "Street 38, Garden City, Cairo, Egypt",
  phone: "01012345272",
  fees: 500,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+38,Garden+City,Cairo"
},
{
  id: 323,
  name: "Dr. Wael Fathy",
  specialty: "Oncologist",
  address: "Street 39, Garden City, Cairo, Egypt",
  phone: "01012345273",
  fees: 500,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+39,Garden+City,Cairo"
},
{
  id: 324,
  name: "Dr. Amgad Salem",
  specialty: "Ophthalmologist",
  address: "Street 40, Garden City, Cairo, Egypt",
  phone: "01012345274",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+40,Garden+City,Cairo"
},
{
  id: 325,
  name: "Dr. Nourhan Tarek",
  specialty: "Ophthalmologist",
  address: "Street 41, Garden City, Cairo, Egypt",
  phone: "01012345275",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+41,Garden+City,Cairo"
},
{
  id: 326,
  name: "Dr. Sameh Youssef",
  specialty: "Ophthalmologist",
  address: "Street 42, Garden City, Cairo, Egypt",
  phone: "01012345276",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+42,Garden+City,Cairo"
},
{
  id: 327,
  name: "Dr. Maha Khaled",
  specialty: "Orthopedic",
  address: "Street 43, Garden City, Cairo, Egypt",
  phone: "01012345277",
  fees: 300,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+43,Garden+City,Cairo"
},
{
  id: 328,
  name: "Dr. Ali Hamed",
  specialty: "Orthopedic",
  address: "Street 44, Garden City, Cairo, Egypt",
  phone: "01012345278",
  fees: 300,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+44,Garden+City,Cairo"
},
{
  id: 329,
  name: "Dr. Hagar Sami",
  specialty: "Orthopedic",
  address: "Street 45, Garden City, Cairo, Egypt",
  phone: "01012345279",
  fees: 300,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+45,Garden+City,Cairo"
},
{
  id: 330,
  name: "Dr. Tamer Adel",
  specialty: "Pediatrician",
  address: "Street 46, Garden City, Cairo, Egypt",
  phone: "01012345280",
  fees: 250,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+46,Garden+City,Cairo"
},
{
  id: 331,
  name: "Dr. Zeinab Mostafa",
  specialty: "Pediatrician",
  address: "Street 47, Garden City, Cairo, Egypt",
  phone: "01012345281",
  fees: 250,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+47,Garden+City,Cairo"
},
{
  id: 332,
  name: "Dr. Nour El Din",
  specialty: "Pediatrician",
  address: "Street 48, Garden City, Cairo, Egypt",
  phone: "01012345282",
  fees: 250,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+48,Garden+City,Cairo"
},
{
  id: 333,
  name: "Dr. Ahmed Gamal",
  specialty: "Psychiatrist",
  address: "Street 49, Garden City, Cairo, Egypt",
  phone: "01012345283",
  fees: 500,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+49,Garden+City,Cairo"
},
{
  id: 334,
  name: "Dr. Karim Mostafa",
  specialty: "Psychiatrist",
  address: "Street 50, Garden City, Cairo, Egypt",
  phone: "01012345284",
  fees: 500,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+50,Garden+City,Cairo"
},
{
  id: 335,
  name: "Dr. Aya Zaki",
  specialty: "Psychiatrist",
  address: "Street 51, Garden City, Cairo, Egypt",
  phone: "01012345285",
  fees: 500,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+51,Garden+City,Cairo"
},
{
  id: 336,
  name: "Dr. Omar Salem",
  specialty: "Pulmonologist",
  address: "Street 52, Garden City, Cairo, Egypt",
  phone: "01012345286",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+52,Garden+City,Cairo"
},
{
  id: 337,
  name: "Dr. Nour Ahmed",
  specialty: "Pulmonologist",
  address: "Street 53, Garden City, Cairo, Egypt",
  phone: "01012345287",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+53,Garden+City,Cairo"
},
{
  id: 338,
  name: "Dr. Layla Hassan",
  specialty: "Pulmonologist",
  address: "Street 54, Garden City, Cairo, Egypt",
  phone: "01012345288",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+54,Garden+City,Cairo"
},
{
  id: 339,
  name: "Dr. Sami Fathy",
  specialty: "Rheumatologist",
  address: "Street 55, Garden City, Cairo, Egypt",
  phone: "01012345289",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+55,Garden+City,Cairo"
},
{
  id: 340,
  name: "Dr. Hala Khaled",
  specialty: "Rheumatologist",
  address: "Street 56, Garden City, Cairo, Egypt",
  phone: "01012345290",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+56,Garden+City,Cairo"
},
{
  id: 341,
  name: "Dr. Tarek Youssef",
  specialty: "Rheumatologist",
  address: "Street 57, Garden City, Cairo, Egypt",
  phone: "01012345291",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+57,Garden+City,Cairo"
},
{
  id: 342,
  name: "Dr. Mona Adel",
  specialty: "Urologist",
  address: "Street 58, Garden City, Cairo, Egypt",
  phone: "01012345292",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+58,Garden+City,Cairo"
},
{
  id: 343,
  name: "Dr. Reem Tarek",
  specialty: "Urologist",
  address: "Street 59, Garden City, Cairo, Egypt",
  phone: "01012345293",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+59,Garden+City,Cairo"
},
{
  id: 344,
  name: "Dr. Khaled Samir",
  specialty: "Urologist",
  address: "Street 60, Garden City, Cairo, Egypt",
  phone: "01012345294",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+60,Garden+City,Cairo"
},
{
  id: 345,
  name: "Dr. Nada Emad",
  specialty: "Allergist",
  address: "Street 1, Heliopolis, Cairo, Egypt",
  phone: "01012345295",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+1,Heliopolis,Cairo"
},
{
  id: 346,
  name: "Dr. Hossam Nour",
  specialty: "Allergist",
  address: "Street 2, Heliopolis, Cairo, Egypt",
  phone: "01012345296",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+2,Heliopolis,Cairo"
},
{
  id: 347,
  name: "Dr. Shaimaa Ali",
  specialty: "Allergist",
  address: "Street 3, Heliopolis, Cairo, Egypt",
  phone: "01012345297",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+3,Heliopolis,Cairo"
},
{
  id: 348,
  name: "Dr. Wael Fathy",
  specialty: "Cardiologist",
  address: "Street 4, Heliopolis, Cairo, Egypt",
  phone: "01012345298",
  fees: 450,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+4,Heliopolis,Cairo"
},
{
  id: 349,
  name: "Dr. Amgad Salem",
  specialty: "Cardiologist",
  address: "Street 5, Heliopolis, Cairo, Egypt",
  phone: "01012345299",
  fees: 450,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+5,Heliopolis,Cairo"
},
{
  id: 350,
  name: "Dr. Nourhan Tarek",
  specialty: "Cardiologist",
  address: "Street 6, Heliopolis, Cairo, Egypt",
  phone: "01012345300",
  fees: 450,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+6,Heliopolis,Cairo"
},
{
  id: 351,
  name: "Dr. Sameh Youssef",
  specialty: "Dentist",
  address: "Street 7, Heliopolis, Cairo, Egypt",
  phone: "01012345301",
  fees: 300,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+7,Heliopolis,Cairo"
},
{
  id: 352,
  name: "Dr. Maha Khaled",
  specialty: "Dentist",
  address: "Street 8, Heliopolis, Cairo, Egypt",
  phone: "01012345302",
  fees: 300,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+8,Heliopolis,Cairo"
},
{
  id: 353,
  name: "Dr. Ali Hamed",
  specialty: "Dentist",
  address: "Street 9, Heliopolis, Cairo, Egypt",
  phone: "01012345303",
  fees: 300,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+9,Heliopolis,Cairo"
},
{
  id: 354,
  name: "Dr. Hagar Sami",
  specialty: "Dermatologist",
  address: "Street 10, Heliopolis, Cairo, Egypt",
  phone: "01012345304",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+10,Heliopolis,Cairo"
},
{
  id: 355,
  name: "Dr. Tamer Adel",
  specialty: "Dermatologist",
  address: "Street 11, Heliopolis, Cairo, Egypt",
  phone: "01012345305",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+11,Heliopolis,Cairo"
},
{
  id: 356,
  name: "Dr. Zeinab Mostafa",
  specialty: "Dermatologist",
  address: "Street 12, Heliopolis, Cairo, Egypt",
  phone: "01012345306",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+12,Heliopolis,Cairo"
},
{
  id: 357,
  name: "Dr. Nour El Din",
  specialty: "Endocrinologist",
  address: "Street 13, Heliopolis, Cairo, Egypt",
  phone: "01012345307",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+13,Heliopolis,Cairo"
},
{
  id: 358,
  name: "Dr. Ahmed Gamal",
  specialty: "Endocrinologist",
  address: "Street 14, Heliopolis, Cairo, Egypt",
  phone: "01012345308",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+14,Heliopolis,Cairo"
},
{
  id: 359,
  name: "Dr. Karim Mostafa",
  specialty: "Endocrinologist",
  address: "Street 15, Heliopolis, Cairo, Egypt",
  phone: "01012345309",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+15,Heliopolis,Cairo"
},
{
  id: 360,
  name: "Dr. Aya Zaki",
  specialty: "ENT",
  address: "Street 16, Heliopolis, Cairo, Egypt",
  phone: "01012345310",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+16,Heliopolis,Cairo"
},
{
  id: 361,
  name: "Dr. Omar Salem",
  specialty: "ENT",
  address: "Street 17, Heliopolis, Cairo, Egypt",
  phone: "01012345311",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+17,Heliopolis,Cairo"
},
{
  id: 362,
  name: "Dr. Nour Ahmed",
  specialty: "ENT",
  address: "Street 18, Heliopolis, Cairo, Egypt",
  phone: "01012345312",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+18,Heliopolis,Cairo"
},
{
  id: 363,
  name: "Dr. Layla Hassan",
  specialty: "Gastroenterologist",
  address: "Street 19, Heliopolis, Cairo, Egypt",
  phone: "01012345313",
  fees: 450,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+19,Heliopolis,Cairo"
},
{
  id: 364,
  name: "Dr. Sami Fathy",
  specialty: "Gastroenterologist",
  address: "Street 20, Heliopolis, Cairo, Egypt",
  phone: "01012345314",
  fees: 450,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+20,Heliopolis,Cairo"
},
{
  id: 365,
  name: "Dr. Hala Khaled",
  specialty: "Gastroenterologist",
  address: "Street 21, Heliopolis, Cairo, Egypt",
  phone: "01012345315",
  fees: 450,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+21,Heliopolis,Cairo"
},
{
  id: 366,
  name: "Dr. Tarek Youssef",
  specialty: "General Practitioner",
  address: "Street 22, Heliopolis, Cairo, Egypt",
  phone: "01012345316",
  fees: 200,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+22,Heliopolis,Cairo"
},
{
  id: 367,
  name: "Dr. Mona Adel",
  specialty: "General Practitioner",
  address: "Street 23, Heliopolis, Cairo, Egypt",
  phone: "01012345317",
  fees: 200,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+23,Heliopolis,Cairo"
},
{
  id: 368,
  name: "Dr. Reem Tarek",
  specialty: "General Practitioner",
  address: "Street 24, Heliopolis, Cairo, Egypt",
  phone: "01012345318",
  fees: 200,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+24,Heliopolis,Cairo"
},
{
  id: 369,
  name: "Dr. Khaled Samir",
  specialty: "Gynecologist",
  address: "Street 25, Heliopolis, Cairo, Egypt",
  phone: "01012345319",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+25,Heliopolis,Cairo"
},
{
  id: 370,
  name: "Dr. Nada Emad",
  specialty: "Gynecologist",
  address: "Street 26, Heliopolis, Cairo, Egypt",
  phone: "01012345320",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+26,Heliopolis,Cairo"
},
{
  id: 371,
  name: "Dr. Hossam Nour",
  specialty: "Gynecologist",
  address: "Street 27, Heliopolis, Cairo, Egypt",
  phone: "01012345321",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+27,Heliopolis,Cairo"
},
{
  id: 372,
  name: "Dr. Shaimaa Ali",
  specialty: "Hematologist",
  address: "Street 28, Heliopolis, Cairo, Egypt",
  phone: "01012345322",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+28,Heliopolis,Cairo"
},
{
  id: 373,
  name: "Dr. Wael Fathy",
  specialty: "Hematologist",
  address: "Street 29, Heliopolis, Cairo, Egypt",
  phone: "01012345323",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+29,Heliopolis,Cairo"
},
{
  id: 374,
  name: "Dr. Amgad Salem",
  specialty: "Hematologist",
  address: "Street 30, Heliopolis, Cairo, Egypt",
  phone: "01012345324",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+30,Heliopolis,Cairo"
},
{
  id: 375,
  name: "Dr. Nourhan Tarek",
  specialty: "Nephrologist",
  address: "Street 31, Heliopolis, Cairo, Egypt",
  phone: "01012345325",
  fees: 450,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+31,Heliopolis,Cairo"
},
{
  id: 376,
  name: "Dr. Sameh Youssef",
  specialty: "Nephrologist",
  address: "Street 32, Heliopolis, Cairo, Egypt",
  phone: "01012345326",
  fees: 450,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+32,Heliopolis,Cairo"
},
{
  id: 377,
  name: "Dr. Maha Khaled",
  specialty: "Nephrologist",
  address: "Street 33, Heliopolis, Cairo, Egypt",
  phone: "01012345327",
  fees: 450,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+33,Heliopolis,Cairo"
},
{
  id: 378,
  name: "Dr. Ali Hamed",
  specialty: "Neurologist",
  address: "Street 34, Heliopolis, Cairo, Egypt",
  phone: "01012345328",
  fees: 500,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+34,Heliopolis,Cairo"
},
{
  id: 379,
  name: "Dr. Hagar Sami",
  specialty: "Neurologist",
  address: "Street 35, Heliopolis, Cairo, Egypt",
  phone: "01012345329",
  fees: 500,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+35,Heliopolis,Cairo"
},
{
  id: 380,
  name: "Dr. Tamer Adel",
  specialty: "Neurologist",
  address: "Street 36, Heliopolis, Cairo, Egypt",
  phone: "01012345330",
  fees: 500,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+36,Heliopolis,Cairo"
},
{
  id: 381,
  name: "Dr. Zeinab Mostafa",
  specialty: "Oncologist",
  address: "Street 37, Heliopolis, Cairo, Egypt",
  phone: "01012345331",
  fees: 500,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+37,Heliopolis,Cairo"
},
{
  id: 382,
  name: "Dr. Nour El Din",
  specialty: "Oncologist",
  address: "Street 38, Heliopolis, Cairo, Egypt",
  phone: "01012345332",
  fees: 500,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+38,Heliopolis,Cairo"
},
{
  id: 383,
  name: "Dr. Ahmed Gamal",
  specialty: "Oncologist",
  address: "Street 39, Heliopolis, Cairo, Egypt",
  phone: "01012345333",
  fees: 500,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+39,Heliopolis,Cairo"
},
{
  id: 384,
  name: "Dr. Karim Mostafa",
  specialty: "Ophthalmologist",
  address: "Street 40, Heliopolis, Cairo, Egypt",
  phone: "01012345334",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+40,Heliopolis,Cairo"
},
{
  id: 385,
  name: "Dr. Aya Zaki",
  specialty: "Ophthalmologist",
  address: "Street 41, Heliopolis, Cairo, Egypt",
  phone: "01012345335",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+41,Heliopolis,Cairo"
},
{
  id: 386,
  name: "Dr. Omar Salem",
  specialty: "Ophthalmologist",
  address: "Street 42, Heliopolis, Cairo, Egypt",
  phone: "01012345336",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+42,Heliopolis,Cairo"
},
{
  id: 387,
  name: "Dr. Nour Ahmed",
  specialty: "Orthopedic",
  address: "Street 43, Heliopolis, Cairo, Egypt",
  phone: "01012345337",
  fees: 300,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+43,Heliopolis,Cairo"
},
{
  id: 388,
  name: "Dr. Layla Hassan",
  specialty: "Orthopedic",
  address: "Street 44, Heliopolis, Cairo, Egypt",
  phone: "01012345338",
  fees: 300,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+44,Heliopolis,Cairo"
},
{
  id: 389,
  name: "Dr. Sami Fathy",
  specialty: "Orthopedic",
  address: "Street 45, Heliopolis, Cairo, Egypt",
  phone: "01012345339",
  fees: 300,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+45,Heliopolis,Cairo"
},
{
  id: 390,
  name: "Dr. Hala Khaled",
  specialty: "Pediatrician",
  address: "Street 46, Heliopolis, Cairo, Egypt",
  phone: "01012345340",
  fees: 250,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+46,Heliopolis,Cairo"
},
{
  id: 391,
  name: "Dr. Tarek Youssef",
  specialty: "Pediatrician",
  address: "Street 47, Heliopolis, Cairo, Egypt",
  phone: "01012345341",
  fees: 250,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+47,Heliopolis,Cairo"
},
{
  id: 392,
  name: "Dr. Mona Adel",
  specialty: "Pediatrician",
  address: "Street 48, Heliopolis, Cairo, Egypt",
  phone: "01012345342",
  fees: 250,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+48,Heliopolis,Cairo"
},
{
  id: 393,
  name: "Dr. Reem Tarek",
  specialty: "Psychiatrist",
  address: "Street 49, Heliopolis, Cairo, Egypt",
  phone: "01012345343",
  fees: 500,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+49,Heliopolis,Cairo"
},
{
  id: 394,
  name: "Dr. Khaled Samir",
  specialty: "Psychiatrist",
  address: "Street 50, Heliopolis, Cairo, Egypt",
  phone: "01012345344",
  fees: 500,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+50,Heliopolis,Cairo"
},
{
  id: 395,
  name: "Dr. Nada Emad",
  specialty: "Psychiatrist",
  address: "Street 51, Heliopolis, Cairo, Egypt",
  phone: "01012345345",
  fees: 500,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+51,Heliopolis,Cairo"
},
{
  id: 396,
  name: "Dr. Hossam Nour",
  specialty: "Pulmonologist",
  address: "Street 52, Heliopolis, Cairo, Egypt",
  phone: "01012345346",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+52,Heliopolis,Cairo"
},
{
  id: 397,
  name: "Dr. Shaimaa Ali",
  specialty: "Pulmonologist",
  address: "Street 53, Heliopolis, Cairo, Egypt",
  phone: "01012345347",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+53,Heliopolis,Cairo"
},
{
  id: 398,
  name: "Dr. Wael Fathy",
  specialty: "Pulmonologist",
  address: "Street 54, Heliopolis, Cairo, Egypt",
  phone: "01012345348",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+54,Heliopolis,Cairo"
},
{
  id: 399,
  name: "Dr. Amgad Salem",
  specialty: "Rheumatologist",
  address: "Street 55, Heliopolis, Cairo, Egypt",
  phone: "01012345349",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+55,Heliopolis,Cairo"
},
{
  id: 400,
  name: "Dr. Nourhan Tarek",
  specialty: "Rheumatologist",
  address: "Street 56, Heliopolis, Cairo, Egypt",
  phone: "01012345350",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+56,Heliopolis,Cairo"
},
{
  id: 401,
  name: "Dr. Sameh Youssef",
  specialty: "Rheumatologist",
  address: "Street 57, Heliopolis, Cairo, Egypt",
  phone: "01012345351",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+57,Heliopolis,Cairo"
},
{
  id: 402,
  name: "Dr. Maha Khaled",
  specialty: "Urologist",
  address: "Street 58, Heliopolis, Cairo, Egypt",
  phone: "01012345352",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+58,Heliopolis,Cairo"
},
{
  id: 403,
  name: "Dr. Ali Hamed",
  specialty: "Urologist",
  address: "Street 59, Heliopolis, Cairo, Egypt",
  phone: "01012345353",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+59,Heliopolis,Cairo"
},
{
  id: 404,
  name: "Dr. Hagar Sami",
  specialty: "Urologist",
  address: "Street 60, Heliopolis, Cairo, Egypt",
  phone: "01012345354",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+60,Heliopolis,Cairo"
},
{
  id: 405,
  name: "Dr. Tamer Adel",
  specialty: "Allergist",
  address: "Street 1, Maadi, Cairo, Egypt",
  phone: "01012345355",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+1,Maadi,Cairo"
},
{
  id: 406,
  name: "Dr. Zeinab Mostafa",
  specialty: "Allergist",
  address: "Street 2, Maadi, Cairo, Egypt",
  phone: "01012345356",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+2,Maadi,Cairo"
},
{
  id: 407,
  name: "Dr. Nour El Din",
  specialty: "Allergist",
  address: "Street 3, Maadi, Cairo, Egypt",
  phone: "01012345357",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+3,Maadi,Cairo"
},
{
  id: 408,
  name: "Dr. Ahmed Gamal",
  specialty: "Cardiologist",
  address: "Street 4, Maadi, Cairo, Egypt",
  phone: "01012345358",
  fees: 450,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+4,Maadi,Cairo"
},
{
  id: 409,
  name: "Dr. Karim Mostafa",
  specialty: "Cardiologist",
  address: "Street 5, Maadi, Cairo, Egypt",
  phone: "01012345359",
  fees: 450,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+5,Maadi,Cairo"
},
{
  id: 410,
  name: "Dr. Aya Zaki",
  specialty: "Cardiologist",
  address: "Street 6, Maadi, Cairo, Egypt",
  phone: "01012345360",
  fees: 450,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+6,Maadi,Cairo"
},
{
  id: 411,
  name: "Dr. Omar Salem",
  specialty: "Dentist",
  address: "Street 7, Maadi, Cairo, Egypt",
  phone: "01012345361",
  fees: 300,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+7,Maadi,Cairo"
},
{
  id: 412,
  name: "Dr. Nour Ahmed",
  specialty: "Dentist",
  address: "Street 8, Maadi, Cairo, Egypt",
  phone: "01012345362",
  fees: 300,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+8,Maadi,Cairo"
},
{
  id: 413,
  name: "Dr. Layla Hassan",
  specialty: "Dentist",
  address: "Street 9, Maadi, Cairo, Egypt",
  phone: "01012345363",
  fees: 300,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+9,Maadi,Cairo"
},
{
  id: 414,
  name: "Dr. Sami Fathy",
  specialty: "Dermatologist",
  address: "Street 10, Maadi, Cairo, Egypt",
  phone: "01012345364",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+10,Maadi,Cairo"
},
{
  id: 415,
  name: "Dr. Hala Khaled",
  specialty: "Dermatologist",
  address: "Street 11, Maadi, Cairo, Egypt",
  phone: "01012345365",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+11,Maadi,Cairo"
},
{
  id: 416,
  name: "Dr. Tarek Youssef",
  specialty: "Dermatologist",
  address: "Street 12, Maadi, Cairo, Egypt",
  phone: "01012345366",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+12,Maadi,Cairo"
},
{
  id: 417,
  name: "Dr. Mona Adel",
  specialty: "Endocrinologist",
  address: "Street 13, Maadi, Cairo, Egypt",
  phone: "01012345367",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+13,Maadi,Cairo"
},
{
  id: 418,
  name: "Dr. Reem Tarek",
  specialty: "Endocrinologist",
  address: "Street 14, Maadi, Cairo, Egypt",
  phone: "01012345368",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+14,Maadi,Cairo"
},
{
  id: 419,
  name: "Dr. Khaled Samir",
  specialty: "Endocrinologist",
  address: "Street 15, Maadi, Cairo, Egypt",
  phone: "01012345369",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+15,Maadi,Cairo"
},
{
  id: 420,
  name: "Dr. Nada Emad",
  specialty: "ENT",
  address: "Street 16, Maadi, Cairo, Egypt",
  phone: "01012345370",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+16,Maadi,Cairo"
},
{
  id: 421,
  name: "Dr. Hossam Nour",
  specialty: "ENT",
  address: "Street 17, Maadi, Cairo, Egypt",
  phone: "01012345371",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+17,Maadi,Cairo"
},
{
  id: 422,
  name: "Dr. Shaimaa Ali",
  specialty: "ENT",
  address: "Street 18, Maadi, Cairo, Egypt",
  phone: "01012345372",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+18,Maadi,Cairo"
},
{
  id: 423,
  name: "Dr. Wael Fathy",
  specialty: "Gastroenterologist",
  address: "Street 19, Maadi, Cairo, Egypt",
  phone: "01012345373",
  fees: 450,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+19,Maadi,Cairo"
},
{
  id: 424,
  name: "Dr. Amgad Salem",
  specialty: "Gastroenterologist",
  address: "Street 20, Maadi, Cairo, Egypt",
  phone: "01012345374",
  fees: 450,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+20,Maadi,Cairo"
},
{
  id: 425,
  name: "Dr. Nourhan Tarek",
  specialty: "Gastroenterologist",
  address: "Street 21, Maadi, Cairo, Egypt",
  phone: "01012345375",
  fees: 450,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+21,Maadi,Cairo"
},
{
  id: 426,
  name: "Dr. Sameh Youssef",
  specialty: "General Practitioner",
  address: "Street 22, Maadi, Cairo, Egypt",
  phone: "01012345376",
  fees: 200,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+22,Maadi,Cairo"
},
{
  id: 427,
  name: "Dr. Maha Khaled",
  specialty: "General Practitioner",
  address: "Street 23, Maadi, Cairo, Egypt",
  phone: "01012345377",
  fees: 200,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+23,Maadi,Cairo"
},
{
  id: 428,
  name: "Dr. Ali Hamed",
  specialty: "General Practitioner",
  address: "Street 24, Maadi, Cairo, Egypt",
  phone: "01012345378",
  fees: 200,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+24,Maadi,Cairo"
},
{
  id: 429,
  name: "Dr. Hagar Sami",
  specialty: "Gynecologist",
  address: "Street 25, Maadi, Cairo, Egypt",
  phone: "01012345379",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+25,Maadi,Cairo"
},
{
  id: 430,
  name: "Dr. Tamer Adel",
  specialty: "Gynecologist",
  address: "Street 26, Maadi, Cairo, Egypt",
  phone: "01012345380",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+26,Maadi,Cairo"
},
{
  id: 431,
  name: "Dr. Zeinab Mostafa",
  specialty: "Gynecologist",
  address: "Street 27, Maadi, Cairo, Egypt",
  phone: "01012345381",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+27,Maadi,Cairo"
},
{
  id: 432,
  name: "Dr. Nour El Din",
  specialty: "Hematologist",
  address: "Street 28, Maadi, Cairo, Egypt",
  phone: "01012345382",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+28,Maadi,Cairo"
},
{
  id: 433,
  name: "Dr. Ahmed Gamal",
  specialty: "Hematologist",
  address: "Street 29, Maadi, Cairo, Egypt",
  phone: "01012345383",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+29,Maadi,Cairo"
},
{
  id: 434,
  name: "Dr. Karim Mostafa",
  specialty: "Hematologist",
  address: "Street 30, Maadi, Cairo, Egypt",
  phone: "01012345384",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+30,Maadi,Cairo"
},
{
  id: 435,
  name: "Dr. Aya Zaki",
  specialty: "Nephrologist",
  address: "Street 31, Maadi, Cairo, Egypt",
  phone: "01012345385",
  fees: 450,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+31,Maadi,Cairo"
},
{
  id: 436,
  name: "Dr. Omar Salem",
  specialty: "Nephrologist",
  address: "Street 32, Maadi, Cairo, Egypt",
  phone: "01012345386",
  fees: 450,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+32,Maadi,Cairo"
},
{
  id: 437,
  name: "Dr. Nour Ahmed",
  specialty: "Nephrologist",
  address: "Street 33, Maadi, Cairo, Egypt",
  phone: "01012345387",
  fees: 450,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+33,Maadi,Cairo"
},
{
  id: 438,
  name: "Dr. Layla Hassan",
  specialty: "Neurologist",
  address: "Street 34, Maadi, Cairo, Egypt",
  phone: "01012345388",
  fees: 500,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+34,Maadi,Cairo"
},
{
  id: 439,
  name: "Dr. Sami Fathy",
  specialty: "Neurologist",
  address: "Street 35, Maadi, Cairo, Egypt",
  phone: "01012345389",
  fees: 500,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+35,Maadi,Cairo"
},
{
  id: 440,
  name: "Dr. Hala Khaled",
  specialty: "Neurologist",
  address: "Street 36, Maadi, Cairo, Egypt",
  phone: "01012345390",
  fees: 500,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+36,Maadi,Cairo"
},
{
  id: 441,
  name: "Dr. Tarek Youssef",
  specialty: "Oncologist",
  address: "Street 37, Maadi, Cairo, Egypt",
  phone: "01012345391",
  fees: 500,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+37,Maadi,Cairo"
},
{
  id: 442,
  name: "Dr. Mona Adel",
  specialty: "Oncologist",
  address: "Street 38, Maadi, Cairo, Egypt",
  phone: "01012345392",
  fees: 500,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+38,Maadi,Cairo"
},
{
  id: 443,
  name: "Dr. Reem Tarek",
  specialty: "Oncologist",
  address: "Street 39, Maadi, Cairo, Egypt",
  phone: "01012345393",
  fees: 500,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+39,Maadi,Cairo"
},
{
  id: 444,
  name: "Dr. Khaled Samir",
  specialty: "Ophthalmologist",
  address: "Street 40, Maadi, Cairo, Egypt",
  phone: "01012345394",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+40,Maadi,Cairo"
},
{
  id: 445,
  name: "Dr. Nada Emad",
  specialty: "Ophthalmologist",
  address: "Street 41, Maadi, Cairo, Egypt",
  phone: "01012345395",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+41,Maadi,Cairo"
},
{
  id: 446,
  name: "Dr. Hossam Nour",
  specialty: "Ophthalmologist",
  address: "Street 42, Maadi, Cairo, Egypt",
  phone: "01012345396",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+42,Maadi,Cairo"
},
{
  id: 447,
  name: "Dr. Shaimaa Ali",
  specialty: "Orthopedic",
  address: "Street 43, Maadi, Cairo, Egypt",
  phone: "01012345397",
  fees: 300,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+43,Maadi,Cairo"
},
{
  id: 448,
  name: "Dr. Wael Fathy",
  specialty: "Orthopedic",
  address: "Street 44, Maadi, Cairo, Egypt",
  phone: "01012345398",
  fees: 300,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+44,Maadi,Cairo"
},
{
  id: 449,
  name: "Dr. Amgad Salem",
  specialty: "Orthopedic",
  address: "Street 45, Maadi, Cairo, Egypt",
  phone: "01012345399",
  fees: 300,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+45,Maadi,Cairo"
},
{
  id: 450,
  name: "Dr. Nourhan Tarek",
  specialty: "Pediatrician",
  address: "Street 46, Maadi, Cairo, Egypt",
  phone: "01012345400",
  fees: 250,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+46,Maadi,Cairo"
},
{
  id: 451,
  name: "Dr. Sameh Youssef",
  specialty: "Pediatrician",
  address: "Street 47, Maadi, Cairo, Egypt",
  phone: "01012345401",
  fees: 250,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+47,Maadi,Cairo"
},
{
  id: 452,
  name: "Dr. Maha Khaled",
  specialty: "Pediatrician",
  address: "Street 48, Maadi, Cairo, Egypt",
  phone: "01012345402",
  fees: 250,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+48,Maadi,Cairo"
},
{
  id: 453,
  name: "Dr. Ali Hamed",
  specialty: "Psychiatrist",
  address: "Street 49, Maadi, Cairo, Egypt",
  phone: "01012345403",
  fees: 500,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+49,Maadi,Cairo"
},
{
  id: 454,
  name: "Dr. Hagar Sami",
  specialty: "Psychiatrist",
  address: "Street 50, Maadi, Cairo, Egypt",
  phone: "01012345404",
  fees: 500,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+50,Maadi,Cairo"
},
{
  id: 455,
  name: "Dr. Tamer Adel",
  specialty: "Psychiatrist",
  address: "Street 51, Maadi, Cairo, Egypt",
  phone: "01012345405",
  fees: 500,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+51,Maadi,Cairo"
},
{
  id: 456,
  name: "Dr. Zeinab Mostafa",
  specialty: "Pulmonologist",
  address: "Street 52, Maadi, Cairo, Egypt",
  phone: "01012345406",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+52,Maadi,Cairo"
},
{
  id: 457,
  name: "Dr. Nour El Din",
  specialty: "Pulmonologist",
  address: "Street 53, Maadi, Cairo, Egypt",
  phone: "01012345407",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+53,Maadi,Cairo"
},
{
  id: 458,
  name: "Dr. Ahmed Gamal",
  specialty: "Pulmonologist",
  address: "Street 54, Maadi, Cairo, Egypt",
  phone: "01012345408",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+54,Maadi,Cairo"
},
{
  id: 459,
  name: "Dr. Karim Mostafa",
  specialty: "Rheumatologist",
  address: "Street 55, Maadi, Cairo, Egypt",
  phone: "01012345409",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+55,Maadi,Cairo"
},
{
  id: 460,
  name: "Dr. Aya Zaki",
  specialty: "Rheumatologist",
  address: "Street 56, Maadi, Cairo, Egypt",
  phone: "01012345410",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+56,Maadi,Cairo"
},
{
  id: 461,
  name: "Dr. Omar Salem",
  specialty: "Rheumatologist",
  address: "Street 57, Maadi, Cairo, Egypt",
  phone: "01012345411",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+57,Maadi,Cairo"
},
{
  id: 462,
  name: "Dr. Nour Ahmed",
  specialty: "Urologist",
  address: "Street 58, Maadi, Cairo, Egypt",
  phone: "01012345412",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+58,Maadi,Cairo"
},
{
  id: 463,
  name: "Dr. Layla Hassan",
  specialty: "Urologist",
  address: "Street 59, Maadi, Cairo, Egypt",
  phone: "01012345413",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+59,Maadi,Cairo"
},
{
  id: 464,
  name: "Dr. Sami Fathy",
  specialty: "Urologist",
  address: "Street 60, Maadi, Cairo, Egypt",
  phone: "01012345414",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+60,Maadi,Cairo"
},
{
  id: 465,
  name: "Dr. Hala Khaled",
  specialty: "Allergist",
  address: "Street 1, Mohandessin, Cairo, Egypt",
  phone: "01012345415",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+1,Mohandessin,Cairo"
},
{
  id: 466,
  name: "Dr. Tarek Youssef",
  specialty: "Allergist",
  address: "Street 2, Mohandessin, Cairo, Egypt",
  phone: "01012345416",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+2,Mohandessin,Cairo"
},
{
  id: 467,
  name: "Dr. Mona Adel",
  specialty: "Allergist",
  address: "Street 3, Mohandessin, Cairo, Egypt",
  phone: "01012345417",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+3,Mohandessin,Cairo"
},
{
  id: 468,
  name: "Dr. Reem Tarek",
  specialty: "Cardiologist",
  address: "Street 4, Mohandessin, Cairo, Egypt",
  phone: "01012345418",
  fees: 450,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+4,Mohandessin,Cairo"
},
{
  id: 469,
  name: "Dr. Khaled Samir",
  specialty: "Cardiologist",
  address: "Street 5, Mohandessin, Cairo, Egypt",
  phone: "01012345419",
  fees: 450,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+5,Mohandessin,Cairo"
},
{
  id: 470,
  name: "Dr. Nada Emad",
  specialty: "Cardiologist",
  address: "Street 6, Mohandessin, Cairo, Egypt",
  phone: "01012345420",
  fees: 450,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+6,Mohandessin,Cairo"
},
{
  id: 471,
  name: "Dr. Hossam Nour",
  specialty: "Dentist",
  address: "Street 7, Mohandessin, Cairo, Egypt",
  phone: "01012345421",
  fees: 300,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+7,Mohandessin,Cairo"
},
{
  id: 472,
  name: "Dr. Shaimaa Ali",
  specialty: "Dentist",
  address: "Street 8, Mohandessin, Cairo, Egypt",
  phone: "01012345422",
  fees: 300,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+8,Mohandessin,Cairo"
},
{
  id: 473,
  name: "Dr. Wael Fathy",
  specialty: "Dentist",
  address: "Street 9, Mohandessin, Cairo, Egypt",
  phone: "01012345423",
  fees: 300,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+9,Mohandessin,Cairo"
},
{
  id: 474,
  name: "Dr. Amgad Salem",
  specialty: "Dermatologist",
  address: "Street 10, Mohandessin, Cairo, Egypt",
  phone: "01012345424",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+10,Mohandessin,Cairo"
},
{
  id: 475,
  name: "Dr. Nourhan Tarek",
  specialty: "Dermatologist",
  address: "Street 11, Mohandessin, Cairo, Egypt",
  phone: "01012345425",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+11,Mohandessin,Cairo"
},
{
  id: 476,
  name: "Dr. Sameh Youssef",
  specialty: "Dermatologist",
  address: "Street 12, Mohandessin, Cairo, Egypt",
  phone: "01012345426",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+12,Mohandessin,Cairo"
},
{
  id: 477,
  name: "Dr. Maha Khaled",
  specialty: "Endocrinologist",
  address: "Street 13, Mohandessin, Cairo, Egypt",
  phone: "01012345427",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+13,Mohandessin,Cairo"
},
{
  id: 478,
  name: "Dr. Ali Hamed",
  specialty: "Endocrinologist",
  address: "Street 14, Mohandessin, Cairo, Egypt",
  phone: "01012345428",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+14,Mohandessin,Cairo"
},
{
  id: 479,
  name: "Dr. Hagar Sami",
  specialty: "Endocrinologist",
  address: "Street 15, Mohandessin, Cairo, Egypt",
  phone: "01012345429",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+15,Mohandessin,Cairo"
},
{
  id: 480,
  name: "Dr. Tamer Adel",
  specialty: "ENT",
  address: "Street 16, Mohandessin, Cairo, Egypt",
  phone: "01012345430",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+16,Mohandessin,Cairo"
},
{
  id: 481,
  name: "Dr. Zeinab Mostafa",
  specialty: "ENT",
  address: "Street 17, Mohandessin, Cairo, Egypt",
  phone: "01012345431",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+17,Mohandessin,Cairo"
},
{
  id: 482,
  name: "Dr. Nour El Din",
  specialty: "ENT",
  address: "Street 18, Mohandessin, Cairo, Egypt",
  phone: "01012345432",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+18,Mohandessin,Cairo"
},
{
  id: 483,
  name: "Dr. Ahmed Gamal",
  specialty: "Gastroenterologist",
  address: "Street 19, Mohandessin, Cairo, Egypt",
  phone: "01012345433",
  fees: 450,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+19,Mohandessin,Cairo"
},
{
  id: 484,
  name: "Dr. Karim Mostafa",
  specialty: "Gastroenterologist",
  address: "Street 20, Mohandessin, Cairo, Egypt",
  phone: "01012345434",
  fees: 450,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+20,Mohandessin,Cairo"
},
{
  id: 485,
  name: "Dr. Aya Zaki",
  specialty: "Gastroenterologist",
  address: "Street 21, Mohandessin, Cairo, Egypt",
  phone: "01012345435",
  fees: 450,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+21,Mohandessin,Cairo"
},
{
  id: 486,
  name: "Dr. Omar Salem",
  specialty: "General Practitioner",
  address: "Street 22, Mohandessin, Cairo, Egypt",
  phone: "01012345436",
  fees: 200,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+22,Mohandessin,Cairo"
},
{
  id: 487,
  name: "Dr. Nour Ahmed",
  specialty: "General Practitioner",
  address: "Street 23, Mohandessin, Cairo, Egypt",
  phone: "01012345437",
  fees: 200,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+23,Mohandessin,Cairo"
},
{
  id: 488,
  name: "Dr. Layla Hassan",
  specialty: "General Practitioner",
  address: "Street 24, Mohandessin, Cairo, Egypt",
  phone: "01012345438",
  fees: 200,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+24,Mohandessin,Cairo"
},
{
  id: 489,
  name: "Dr. Sami Fathy",
  specialty: "Gynecologist",
  address: "Street 25, Mohandessin, Cairo, Egypt",
  phone: "01012345439",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+25,Mohandessin,Cairo"
},
{
  id: 490,
  name: "Dr. Hala Khaled",
  specialty: "Gynecologist",
  address: "Street 26, Mohandessin, Cairo, Egypt",
  phone: "01012345440",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+26,Mohandessin,Cairo"
},
{
  id: 491,
  name: "Dr. Tarek Youssef",
  specialty: "Gynecologist",
  address: "Street 27, Mohandessin, Cairo, Egypt",
  phone: "01012345441",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+27,Mohandessin,Cairo"
},
{
  id: 492,
  name: "Dr. Mona Adel",
  specialty: "Hematologist",
  address: "Street 28, Mohandessin, Cairo, Egypt",
  phone: "01012345442",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+28,Mohandessin,Cairo"
},
{
  id: 493,
  name: "Dr. Reem Tarek",
  specialty: "Hematologist",
  address: "Street 29, Mohandessin, Cairo, Egypt",
  phone: "01012345443",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+29,Mohandessin,Cairo"
},
{
  id: 494,
  name: "Dr. Khaled Samir",
  specialty: "Hematologist",
  address: "Street 30, Mohandessin, Cairo, Egypt",
  phone: "01012345444",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+30,Mohandessin,Cairo"
},
{
  id: 495,
  name: "Dr. Nada Emad",
  specialty: "Nephrologist",
  address: "Street 31, Mohandessin, Cairo, Egypt",
  phone: "01012345445",
  fees: 450,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+31,Mohandessin,Cairo"
},
{
  id: 496,
  name: "Dr. Hossam Nour",
  specialty: "Nephrologist",
  address: "Street 32, Mohandessin, Cairo, Egypt",
  phone: "01012345446",
  fees: 450,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+32,Mohandessin,Cairo"
},
{
  id: 497,
  name: "Dr. Shaimaa Ali",
  specialty: "Nephrologist",
  address: "Street 33, Mohandessin, Cairo, Egypt",
  phone: "01012345447",
  fees: 450,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+33,Mohandessin,Cairo"
},
{
  id: 498,
  name: "Dr. Wael Fathy",
  specialty: "Neurologist",
  address: "Street 34, Mohandessin, Cairo, Egypt",
  phone: "01012345448",
  fees: 500,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+34,Mohandessin,Cairo"
},
{
  id: 499,
  name: "Dr. Amgad Salem",
  specialty: "Neurologist",
  address: "Street 35, Mohandessin, Cairo, Egypt",
  phone: "01012345449",
  fees: 500,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+35,Mohandessin,Cairo"
},
{
  id: 500,
  name: "Dr. Nourhan Tarek",
  specialty: "Neurologist",
  address: "Street 36, Mohandessin, Cairo, Egypt",
  phone: "01012345450",
  fees: 500,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+36,Mohandessin,Cairo"
},
{
  id: 501,
  name: "Dr. Sameh Youssef",
  specialty: "Oncologist",
  address: "Street 37, Mohandessin, Cairo, Egypt",
  phone: "01012345451",
  fees: 500,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+37,Mohandessin,Cairo"
},
{
  id: 502,
  name: "Dr. Maha Khaled",
  specialty: "Oncologist",
  address: "Street 38, Mohandessin, Cairo, Egypt",
  phone: "01012345452",
  fees: 500,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+38,Mohandessin,Cairo"
},
{
  id: 503,
  name: "Dr. Ali Hamed",
  specialty: "Oncologist",
  address: "Street 39, Mohandessin, Cairo, Egypt",
  phone: "01012345453",
  fees: 500,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+39,Mohandessin,Cairo"
},
{
  id: 504,
  name: "Dr. Hagar Sami",
  specialty: "Ophthalmologist",
  address: "Street 40, Mohandessin, Cairo, Egypt",
  phone: "01012345454",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+40,Mohandessin,Cairo"
},
{
  id: 505,
  name: "Dr. Tamer Adel",
  specialty: "Ophthalmologist",
  address: "Street 41, Mohandessin, Cairo, Egypt",
  phone: "01012345455",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+41,Mohandessin,Cairo"
},
{
  id: 506,
  name: "Dr. Zeinab Mostafa",
  specialty: "Ophthalmologist",
  address: "Street 42, Mohandessin, Cairo, Egypt",
  phone: "01012345456",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+42,Mohandessin,Cairo"
},
{
  id: 507,
  name: "Dr. Nour El Din",
  specialty: "Orthopedic",
  address: "Street 43, Mohandessin, Cairo, Egypt",
  phone: "01012345457",
  fees: 300,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+43,Mohandessin,Cairo"
},
{
  id: 508,
  name: "Dr. Ahmed Gamal",
  specialty: "Orthopedic",
  address: "Street 44, Mohandessin, Cairo, Egypt",
  phone: "01012345458",
  fees: 300,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+44,Mohandessin,Cairo"
},
{
  id: 509,
  name: "Dr. Karim Mostafa",
  specialty: "Orthopedic",
  address: "Street 45, Mohandessin, Cairo, Egypt",
  phone: "01012345459",
  fees: 300,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+45,Mohandessin,Cairo"
},
{
  id: 510,
  name: "Dr. Aya Zaki",
  specialty: "Pediatrician",
  address: "Street 46, Mohandessin, Cairo, Egypt",
  phone: "01012345460",
  fees: 250,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+46,Mohandessin,Cairo"
},
{
  id: 511,
  name: "Dr. Sara Ehab",
  specialty: "Pediatrician",
  address: "Street 47, Mohandessin, Cairo, Egypt",
  phone: "01012345461",
  fees: 250,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+47,Mohandessin,Cairo"
},
{
  id: 512,
  name: "Dr. Yasser Hany",
  specialty: "Pediatrician",
  address: "Street 48, Mohandessin, Cairo, Egypt",
  phone: "01012345462",
  fees: 250,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+48,Mohandessin,Cairo"
},
{
  id: 513,
  name: "Dr. Laila Omar",
  specialty: "Psychiatrist",
  address: "Street 49, Mohandessin, Cairo, Egypt",
  phone: "01012345463",
  fees: 500,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+49,Mohandessin,Cairo"
},
{
  id: 514,
  name: "Dr. Mostafa Reda",
  specialty: "Psychiatrist",
  address: "Street 50, Mohandessin, Cairo, Egypt",
  phone: "01012345464",
  fees: 500,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+50,Mohandessin,Cairo"
},
{
  id: 515,
  name: "Dr. Eman Sherif",
  specialty: "Psychiatrist",
  address: "Street 51, Mohandessin, Cairo, Egypt",
  phone: "01012345465",
  fees: 500,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+51,Mohandessin,Cairo"
},
{
  id: 516,
  name: "Dr. Hesham Talaat",
  specialty: "Pulmonologist",
  address: "Street 52, Mohandessin, Cairo, Egypt",
  phone: "01012345466",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+52,Mohandessin,Cairo"
},
{
  id: 517,
  name: "Dr. Dina Magdy",
  specialty: "Pulmonologist",
  address: "Street 53, Mohandessin, Cairo, Egypt",
  phone: "01012345467",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+53,Mohandessin,Cairo"
},
{
  id: 518,
  name: "Dr. Rami Foad",
  specialty: "Pulmonologist",
  address: "Street 54, Mohandessin, Cairo, Egypt",
  phone: "01012345468",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+54,Mohandessin,Cairo"
},
{
  id: 519,
  name: "Dr. Noha Adel",
  specialty: "Rheumatologist",
  address: "Street 55, Mohandessin, Cairo, Egypt",
  phone: "01012345469",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+55,Mohandessin,Cairo"
},
{
  id: 520,
  name: "Dr. Bassem Khaled",
  specialty: "Rheumatologist",
  address: "Street 56, Mohandessin, Cairo, Egypt",
  phone: "01012345470",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+56,Mohandessin,Cairo"
},
{
  id: 521,
  name: "Dr. Mariam Sami",
  specialty: "Rheumatologist",
  address: "Street 57, Mohandessin, Cairo, Egypt",
  phone: "01012345471",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+57,Mohandessin,Cairo"
},
{
  id: 522,
  name: "Dr. Tamer Nour",
  specialty: "Urologist",
  address: "Street 58, Mohandessin, Cairo, Egypt",
  phone: "01012345472",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+58,Mohandessin,Cairo"
},
{
  id: 523,
  name: "Dr. Rania Essam",
  specialty: "Urologist",
  address: "Street 59, Mohandessin, Cairo, Egypt",
  phone: "01012345473",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+59,Mohandessin,Cairo"
},
{
  id: 524,
  name: "Dr. Khaled Anwar",
  specialty: "Urologist",
  address: "Street 60, Mohandessin, Cairo, Egypt",
  phone: "01012345474",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+60,Mohandessin,Cairo"
},
{
  id: 525,
  name: "Dr. Shereen Hatem",
  specialty: "Allergist",
  address: "Street 1, Nasr City, Cairo, Egypt",
  phone: "01012345475",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+1,Nasr+City,Cairo"
},
{
  id: 526,
  name: "Dr. Fady Maged",
  specialty: "Allergist",
  address: "Street 2, Nasr City, Cairo, Egypt",
  phone: "01012345476",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+2,Nasr+City,Cairo"
},
{
  id: 527,
  name: "Dr. Amina Ziad",
  specialty: "Allergist",
  address: "Street 3, Nasr City, Cairo, Egypt",
  phone: "01012345477",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+3,Nasr+City,Cairo"
},
{
  id: 528,
  name: "Dr. Omar Bahaa",
  specialty: "Cardiologist",
  address: "Street 4, Nasr City, Cairo, Egypt",
  phone: "01012345478",
  fees: 450,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+4,Nasr+City,Cairo"
},
{
  id: 529,
  name: "Dr. Hoda Yassin",
  specialty: "Cardiologist",
  address: "Street 5, Nasr City, Cairo, Egypt",
  phone: "01012345479",
  fees: 450,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+5,Nasr+City,Cairo"
},
{
  id: 530,
  name: "Dr. Ezzat Salem",
  specialty: "Cardiologist",
  address: "Street 6, Nasr City, Cairo, Egypt",
  phone: "01012345480",
  fees: 450,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+6,Nasr+City,Cairo"
},
{
  id: 531,
  name: "Dr. Nourhan Tarek",
  specialty: "Dentist",
  address: "Street 7, Nasr City, Cairo, Egypt",
  phone: "01012345481",
  fees: 300,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+7,Nasr+City,Cairo"
},
{
  id: 532,
  name: "Dr. Sameh Wael",
  specialty: "Dentist",
  address: "Street 8, Nasr City, Cairo, Egypt",
  phone: "01012345482",
  fees: 300,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+8,Nasr+City,Cairo"
},
{
  id: 533,
  name: "Dr. Maha Lotfy",
  specialty: "Dentist",
  address: "Street 9, Nasr City, Cairo, Egypt",
  phone: "01012345483",
  fees: 300,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+9,Nasr+City,Cairo"
},
{
  id: 534,
  name: "Dr. Adel Hamza",
  specialty: "Dermatologist",
  address: "Street 10, Nasr City, Cairo, Egypt",
  phone: "01012345484",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+10,Nasr+City,Cairo"
},
{
  id: 535,
  name: "Dr. Amr Mahmoud",
  specialty: "Dermatologist",
  address: "Street 11, Nasr City, Cairo, Egypt",
  phone: "01012345485",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+11,Nasr+City,Cairo"
},
{
  id: 536,
  name: "Dr. Sara Ehab",
  specialty: "Dermatologist",
  address: "Street 12, Nasr City, Cairo, Egypt",
  phone: "01012345486",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+12,Nasr+City,Cairo"
},
{
  id: 537,
  name: "Dr. Yasser Hany",
  specialty: "Endocrinologist",
  address: "Street 13, Nasr City, Cairo, Egypt",
  phone: "01012345487",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+13,Nasr+City,Cairo"
},
{
  id: 538,
  name: "Dr. Laila Omar",
  specialty: "Endocrinologist",
  address: "Street 14, Nasr City, Cairo, Egypt",
  phone: "01012345488",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+14,Nasr+City,Cairo"
},
{
  id: 539,
  name: "Dr. Mostafa Reda",
  specialty: "Endocrinologist",
  address: "Street 15, Nasr City, Cairo, Egypt",
  phone: "01012345489",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+15,Nasr+City,Cairo"
},
{
  id: 540,
  name: "Dr. Eman Sherif",
  specialty: "ENT",
  address: "Street 16, Nasr City, Cairo, Egypt",
  phone: "01012345490",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+16,Nasr+City,Cairo"
},
{
  id: 541,
  name: "Dr. Hesham Talaat",
  specialty: "ENT",
  address: "Street 17, Nasr City, Cairo, Egypt",
  phone: "01012345491",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+17,Nasr+City,Cairo"
},
{
  id: 542,
  name: "Dr. Dina Magdy",
  specialty: "ENT",
  address: "Street 18, Nasr City, Cairo, Egypt",
  phone: "01012345492",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+18,Nasr+City,Cairo"
},
{
  id: 543,
  name: "Dr. Rami Foad",
  specialty: "Gastroenterologist",
  address: "Street 19, Nasr City, Cairo, Egypt",
  phone: "01012345493",
  fees: 450,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+19,Nasr+City,Cairo"
},
{
  id: 544,
  name: "Dr. Noha Adel",
  specialty: "Gastroenterologist",
  address: "Street 20, Nasr City, Cairo, Egypt",
  phone: "01012345494",
  fees: 450,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+20,Nasr+City,Cairo"
},
{
  id: 545,
  name: "Dr. Bassem Khaled",
  specialty: "Gastroenterologist",
  address: "Street 21, Nasr City, Cairo, Egypt",
  phone: "01012345495",
  fees: 450,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+21,Nasr+City,Cairo"
},
{
  id: 546,
  name: "Dr. Mariam Sami",
  specialty: "General Practitioner",
  address: "Street 22, Nasr City, Cairo, Egypt",
  phone: "01012345496",
  fees: 200,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+22,Nasr+City,Cairo"
},
{
  id: 547,
  name: "Dr. Tamer Nour",
  specialty: "General Practitioner",
  address: "Street 23, Nasr City, Cairo, Egypt",
  phone: "01012345497",
  fees: 200,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+23,Nasr+City,Cairo"
},
{
  id: 548,
  name: "Dr. Rania Essam",
  specialty: "General Practitioner",
  address: "Street 24, Nasr City, Cairo, Egypt",
  phone: "01012345498",
  fees: 200,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+24,Nasr+City,Cairo"
},
{
  id: 549,
  name: "Dr. Khaled Anwar",
  specialty: "Gynecologist",
  address: "Street 25, Nasr City, Cairo, Egypt",
  phone: "01012345499",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+25,Nasr+City,Cairo"
},
{
  id: 550,
  name: "Dr. Shereen Hatem",
  specialty: "Gynecologist",
  address: "Street 26, Nasr City, Cairo, Egypt",
  phone: "01012345500",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+26,Nasr+City,Cairo"
},
{
  id: 551,
  name: "Dr. Fady Maged",
  specialty: "Gynecologist",
  address: "Street 27, Nasr City, Cairo, Egypt",
  phone: "01012345501",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+27,Nasr+City,Cairo"
},
{
  id: 552,
  name: "Dr. Amina Ziad",
  specialty: "Hematologist",
  address: "Street 28, Nasr City, Cairo, Egypt",
  phone: "01012345502",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+28,Nasr+City,Cairo"
},
{
  id: 553,
  name: "Dr. Omar Bahaa",
  specialty: "Hematologist",
  address: "Street 29, Nasr City, Cairo, Egypt",
  phone: "01012345503",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+29,Nasr+City,Cairo"
},
{
  id: 554,
  name: "Dr. Hoda Yassin",
  specialty: "Hematologist",
  address: "Street 30, Nasr City, Cairo, Egypt",
  phone: "01012345504",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+30,Nasr+City,Cairo"
},
{
  id: 555,
  name: "Dr. Ezzat Salem",
  specialty: "Nephrologist",
  address: "Street 31, Nasr City, Cairo, Egypt",
  phone: "01012345505",
  fees: 450,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+31,Nasr+City,Cairo"
},
{
  id: 556,
  name: "Dr. Nourhan Tarek",
  specialty: "Nephrologist",
  address: "Street 32, Nasr City, Cairo, Egypt",
  phone: "01012345506",
  fees: 450,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+32,Nasr+City,Cairo"
},
{
  id: 557,
  name: "Dr. Sameh Wael",
  specialty: "Nephrologist",
  address: "Street 33, Nasr City, Cairo, Egypt",
  phone: "01012345507",
  fees: 450,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+33,Nasr+City,Cairo"
},
{
  id: 558,
  name: "Dr. Maha Lotfy",
  specialty: "Neurologist",
  address: "Street 34, Nasr City, Cairo, Egypt",
  phone: "01012345508",
  fees: 500,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+34,Nasr+City,Cairo"
},
{
  id: 559,
  name: "Dr. Adel Hamza",
  specialty: "Neurologist",
  address: "Street 35, Nasr City, Cairo, Egypt",
  phone: "01012345509",
  fees: 500,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+35,Nasr+City,Cairo"
},
{
  id: 560,
  name: "Dr. Amr Mahmoud",
  specialty: "Neurologist",
  address: "Street 36, Nasr City, Cairo, Egypt",
  phone: "01012345510",
  fees: 500,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+36,Nasr+City,Cairo"
},
{
  id: 561,
  name: "Dr. Sara Ehab",
  specialty: "Oncologist",
  address: "Street 37, Nasr City, Cairo, Egypt",
  phone: "01012345511",
  fees: 500,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+37,Nasr+City,Cairo"
},
{
  id: 562,
  name: "Dr. Yasser Hany",
  specialty: "Oncologist",
  address: "Street 38, Nasr City, Cairo, Egypt",
  phone: "01012345512",
  fees: 500,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+38,Nasr+City,Cairo"
},
{
  id: 563,
  name: "Dr. Laila Omar",
  specialty: "Oncologist",
  address: "Street 39, Nasr City, Cairo, Egypt",
  phone: "01012345513",
  fees: 500,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+39,Nasr+City,Cairo"
},
{
  id: 564,
  name: "Dr. Mostafa Reda",
  specialty: "Ophthalmologist",
  address: "Street 40, Nasr City, Cairo, Egypt",
  phone: "01012345514",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+40,Nasr+City,Cairo"
},
{
  id: 565,
  name: "Dr. Eman Sherif",
  specialty: "Ophthalmologist",
  address: "Street 41, Nasr City, Cairo, Egypt",
  phone: "01012345515",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+41,Nasr+City,Cairo"
},
{
  id: 566,
  name: "Dr. Hesham Talaat",
  specialty: "Ophthalmologist",
  address: "Street 42, Nasr City, Cairo, Egypt",
  phone: "01012345516",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+42,Nasr+City,Cairo"
},
{
  id: 567,
  name: "Dr. Dina Magdy",
  specialty: "Orthopedic",
  address: "Street 43, Nasr City, Cairo, Egypt",
  phone: "01012345517",
  fees: 300,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+43,Nasr+City,Cairo"
},
{
  id: 568,
  name: "Dr. Rami Foad",
  specialty: "Orthopedic",
  address: "Street 44, Nasr City, Cairo, Egypt",
  phone: "01012345518",
  fees: 300,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+44,Nasr+City,Cairo"
},
{
  id: 569,
  name: "Dr. Noha Adel",
  specialty: "Orthopedic",
  address: "Street 45, Nasr City, Cairo, Egypt",
  phone: "01012345519",
  fees: 300,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+45,Nasr+City,Cairo"
},
{
  id: 570,
  name: "Dr. Bassem Khaled",
  specialty: "Pediatrician",
  address: "Street 46, Nasr City, Cairo, Egypt",
  phone: "01012345520",
  fees: 250,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+46,Nasr+City,Cairo"
},
{
  id: 571,
  name: "Dr. Mariam Sami",
  specialty: "Pediatrician",
  address: "Street 47, Nasr City, Cairo, Egypt",
  phone: "01012345521",
  fees: 250,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+47,Nasr+City,Cairo"
},
{
  id: 572,
  name: "Dr. Tamer Nour",
  specialty: "Pediatrician",
  address: "Street 48, Nasr City, Cairo, Egypt",
  phone: "01012345522",
  fees: 250,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+48,Nasr+City,Cairo"
},
{
  id: 573,
  name: "Dr. Rania Essam",
  specialty: "Psychiatrist",
  address: "Street 49, Nasr City, Cairo, Egypt",
  phone: "01012345523",
  fees: 500,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+49,Nasr+City,Cairo"
},
{
  id: 574,
  name: "Dr. Khaled Anwar",
  specialty: "Psychiatrist",
  address: "Street 50, Nasr City, Cairo, Egypt",
  phone: "01012345524",
  fees: 500,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+50,Nasr+City,Cairo"
},
{
  id: 575,
  name: "Dr. Shereen Hatem",
  specialty: "Psychiatrist",
  address: "Street 51, Nasr City, Cairo, Egypt",
  phone: "01012345525",
  fees: 500,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+51,Nasr+City,Cairo"
},
{
  id: 576,
  name: "Dr. Fady Maged",
  specialty: "Pulmonologist",
  address: "Street 52, Nasr City, Cairo, Egypt",
  phone: "01012345526",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+52,Nasr+City,Cairo"
},
{
  id: 577,
  name: "Dr. Amina Ziad",
  specialty: "Pulmonologist",
  address: "Street 53, Nasr City, Cairo, Egypt",
  phone: "01012345527",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+53,Nasr+City,Cairo"
},
{
  id: 578,
  name: "Dr. Omar Bahaa",
  specialty: "Pulmonologist",
  address: "Street 54, Nasr City, Cairo, Egypt",
  phone: "01012345528",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+54,Nasr+City,Cairo"
},
{
  id: 579,
  name: "Dr. Hoda Yassin",
  specialty: "Rheumatologist",
  address: "Street 55, Nasr City, Cairo, Egypt",
  phone: "01012345529",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+55,Nasr+City,Cairo"
},
{
  id: 580,
  name: "Dr. Ezzat Salem",
  specialty: "Rheumatologist",
  address: "Street 56, Nasr City, Cairo, Egypt",
  phone: "01012345530",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+56,Nasr+City,Cairo"
},
{
  id: 581,
  name: "Dr. Nourhan Tarek",
  specialty: "Rheumatologist",
  address: "Street 57, Nasr City, Cairo, Egypt",
  phone: "01012345531",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+57,Nasr+City,Cairo"
},
{
  id: 582,
  name: "Dr. Sameh Wael",
  specialty: "Urologist",
  address: "Street 58, Nasr City, Cairo, Egypt",
  phone: "01012345532",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+58,Nasr+City,Cairo"
},
{
  id: 583,
  name: "Dr. Maha Lotfy",
  specialty: "Urologist",
  address: "Street 59, Nasr City, Cairo, Egypt",
  phone: "01012345533",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+59,Nasr+City,Cairo"
},
{
  id: 584,
  name: "Dr. Adel Hamza",
  specialty: "Urologist",
  address: "Street 60, Nasr City, Cairo, Egypt",
  phone: "01012345534",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+60,Nasr+City,Cairo"
},
{
  id: 585,
  name: "Dr. Amr Mahmoud",
  specialty: "Allergist",
  address: "Street 1, New Cairo, Cairo, Egypt",
  phone: "01012345535",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+1,New+Cairo,Cairo"
},
{
  id: 586,
  name: "Dr. Sara Ehab",
  specialty: "Allergist",
  address: "Street 2, New Cairo, Cairo, Egypt",
  phone: "01012345536",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+2,New+Cairo,Cairo"
},
{
  id: 587,
  name: "Dr. Yasser Hany",
  specialty: "Allergist",
  address: "Street 3, New Cairo, Cairo, Egypt",
  phone: "01012345537",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+3,New+Cairo,Cairo"
},
{
  id: 588,
  name: "Dr. Laila Omar",
  specialty: "Cardiologist",
  address: "Street 4, New Cairo, Cairo, Egypt",
  phone: "01012345538",
  fees: 450,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+4,New+Cairo,Cairo"
},
{
  id: 589,
  name: "Dr. Mostafa Reda",
  specialty: "Cardiologist",
  address: "Street 5, New Cairo, Cairo, Egypt",
  phone: "01012345539",
  fees: 450,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+5,New+Cairo,Cairo"
},
{
  id: 590,
  name: "Dr. Eman Sherif",
  specialty: "Cardiologist",
  address: "Street 6, New Cairo, Cairo, Egypt",
  phone: "01012345540",
  fees: 450,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+6,New+Cairo,Cairo"
},
{
  id: 591,
  name: "Dr. Hesham Talaat",
  specialty: "Dentist",
  address: "Street 7, New Cairo, Cairo, Egypt",
  phone: "01012345541",
  fees: 300,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+7,New+Cairo,Cairo"
},
{
  id: 592,
  name: "Dr. Dina Magdy",
  specialty: "Dentist",
  address: "Street 8, New Cairo, Cairo, Egypt",
  phone: "01012345542",
  fees: 300,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+8,New+Cairo,Cairo"
},
{
  id: 593,
  name: "Dr. Rami Foad",
  specialty: "Dentist",
  address: "Street 9, New Cairo, Cairo, Egypt",
  phone: "01012345543",
  fees: 300,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+9,New+Cairo,Cairo"
},
{
  id: 594,
  name: "Dr. Noha Adel",
  specialty: "Dermatologist",
  address: "Street 10, New Cairo, Cairo, Egypt",
  phone: "01012345544",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+10,New+Cairo,Cairo"
},
{
  id: 595,
  name: "Dr. Bassem Khaled",
  specialty: "Dermatologist",
  address: "Street 11, New Cairo, Cairo, Egypt",
  phone: "01012345545",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+11,New+Cairo,Cairo"
},
{
  id: 596,
  name: "Dr. Mariam Sami",
  specialty: "Dermatologist",
  address: "Street 12, New Cairo, Cairo, Egypt",
  phone: "01012345546",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+12,New+Cairo,Cairo"
},
{
  id: 597,
  name: "Dr. Tamer Nour",
  specialty: "Endocrinologist",
  address: "Street 13, New Cairo, Cairo, Egypt",
  phone: "01012345547",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+13,New+Cairo,Cairo"
},
{
  id: 598,
  name: "Dr. Rania Essam",
  specialty: "Endocrinologist",
  address: "Street 14, New Cairo, Cairo, Egypt",
  phone: "01012345548",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+14,New+Cairo,Cairo"
},
{
  id: 599,
  name: "Dr. Khaled Anwar",
  specialty: "Endocrinologist",
  address: "Street 15, New Cairo, Cairo, Egypt",
  phone: "01012345549",
  fees: 400,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+15,New+Cairo,Cairo"
},
{
  id: 600,
  name: "Dr. Shereen Hatem",
  specialty: "ENT",
  address: "Street 16, New Cairo, Cairo, Egypt",
  phone: "01012345550",
  fees: 350,
  image: "../assets/d1.jpeg",
  mapLink: "https://maps.google.com/?q=Street+16,New+Cairo,Cairo"
}
];
  
    getdoctor(){
      return this.doctors;
    }
    appointments = [
      {
        time: "6:00 PM - 7:00 PM",
      },
      {
        time: "7:00 PM - 8:00 PM",
      },
      {
        time: "8:00 PM - 9:00 PM",
      },
      {
        time: "9:00 PM - 10:00 PM",
      },
      {
        time: "10:00 PM - 11:00 PM",
      },
      {
        time: "11:00 PM - 12:00 AM",
      }
    ];
    getappointments(){
      return this.appointments;
    }
    Spec = [
      { sp: "ENT" },
      { sp: "Psychiatrist" },
      { sp: "Gynecologist" },
      { sp: "Cardiologist" },
      { sp: "Dentist" },
      { sp: "Dermatologist" },
      { sp: "Neurologist" },
      { sp: "Pediatrician" },
      { sp: "Orthopedic" },
      { sp: "General Practitioner" },
      { sp: "Urologist" },
      { sp: "Ophthalmologist" },
      { sp: "Gastroenterologist" },
      { sp: "Endocrinologist" },
      { sp: "Pulmonologist" },
      { sp: "Rheumatologist" },
      { sp: "Oncologist" },
      { sp: "Nephrologist" },
      { sp: "Hematologist" },
      { sp: "Allergist" }
  ];
  getspec(){
    return this.Spec;
  }
  Town = [
    { name: "6th of October" },
    { name: "Agouza" },
    { name: "Dokki" },
    { name: "Downtown" },
    { name: "Garden City" },
    
   
    { name: "Heliopolis" },
    { name: "Maadi" },
    { name: "Mohandessin" },
    { name: "Nasr City" },
    { name: "New Cairo" },
];
gettown(){
  return this.Town
}
   app =[
    {
      name:'',
      spec:"",
      fees: "",
      app: ""
    }
   ];
  setapp(app: {name:string,spec:string,fees:string, app:string}){
    this.app.push(app);
  }
  getapp(){
    return this.app;
  }


  public bookedAppointments: any[] = [];

 

  addAppointment(appointment: any): void {
    this.bookedAppointments.push(appointment);
  }

  getAppointment(): any[] {
    return this.bookedAppointments;
  }

  clearAppointments(): void {
    this.bookedAppointments = [];
  }


/////////////////  drugs API
  drugs = [
    {
      id: 1,
      specialty: "Pediatrician",
      brand_name: "Lasix 1",
      generic_name: "Furosemide",
      dose: "10 mg",
      price_EGP: 45.98
    },
    {
      id: 2,
      specialty: "Dentist",
      brand_name: "Voltaren 2",
      generic_name: "Diclofenac",
      dose: "50 mg",
      price_EGP: 5.87
    },
    {
      id: 3,
      specialty: "Neurologist",
      brand_name: "Femara 3",
      generic_name: "Letrozole",
      dose: "100 mg",
      price_EGP: 122.26
    },
    {
      id: 4,
      specialty: "Ophthalmologist",
      brand_name: "Zoloft 4",
      generic_name: "Sertraline",
      dose: "5 mg",
      price_EGP: 178.32
    },
    {
      id: 5,
      specialty: "Hematologist",
      brand_name: "Nexium 5",
      generic_name: "Esomeprazole",
      dose: "50 mg",
      price_EGP: 74.98
    },
    {
      id: 6,
      specialty: "Cardiologist",
      brand_name: "Glucophage 6",
      generic_name: "Metformin",
      dose: "20 mg",
      price_EGP: 141.74
    },
    {
      id: 7,
      specialty: "Psychiatrist",
      brand_name: "Paracetamol 7",
      generic_name: "Acetaminophen",
      dose: "100 mg",
      price_EGP: 16.32
    },
    {
      id: 8,
      specialty: "Neurologist",
      brand_name: "Herceptin 8",
      generic_name: "Trastuzumab",
      dose: "50 mg",
      price_EGP: 194.75
    },
    {
      id: 9,
      specialty: "Pulmonologist",
      brand_name: "Lyrica 9",
      generic_name: "Pregabalin",
      dose: "100 mg",
      price_EGP: 89.63
    },
    {
      id: 10,
      specialty: "Pulmonologist",
      brand_name: "Accutane 10",
      generic_name: "Isotretinoin",
      dose: "100 mg",
      price_EGP: 123.37
    },
    {
      id: 11,
      specialty: "Orthopedic",
      brand_name: "Ventolin 11",
      generic_name: "Salbutamol",
      dose: "20 mg",
      price_EGP: 132.05
    },
    {
      id: 12,
      specialty: "Endocrinologist",
      brand_name: "Claritin 12",
      generic_name: "Loratadine",
      dose: "20 mg",
      price_EGP: 118.53
    },
    {
      id: 13,
      specialty: "Gastroenterologist",
      brand_name: "Claritin 13",
      generic_name: "Loratadine",
      dose: "20 mg",
      price_EGP: 72.49
    },
    {
      id: 14,
      specialty: "Dermatologist",
      brand_name: "Sensodyne 14",
      generic_name: "Potassium Nitrate",
      dose: "10 mg",
      price_EGP: 72.48
    },
    {
      id: 15,
      specialty: "Pulmonologist",
      brand_name: "Ventolin 15",
      generic_name: "Salbutamol",
      dose: "10 mg",
      price_EGP: 146.98
    },
    {
      id: 16,
      specialty: "Orthopedic",
      brand_name: "Augmentin 16",
      generic_name: "Amoxicillin/Clavulanic Acid",
      dose: "20 mg",
      price_EGP: 160.96
    },
    {
      id: 17,
      specialty: "General Practitioner",
      brand_name: "Methotrexate 17",
      generic_name: "Methotrexate",
      dose: "10 mg",
      price_EGP: 26.75
    },
    {
      id: 18,
      specialty: "Dentist",
      brand_name: "Glucophage 18",
      generic_name: "Metformin",
      dose: "20 mg",
      price_EGP: 42.91
    },
    {
      id: 19,
      specialty: "Hematologist",
      brand_name: "Xalatan 19",
      generic_name: "Latanoprost",
      dose: "10 mg",
      price_EGP: 94.25
    },
    {
      id: 20,
      specialty: "Allergist",
      brand_name: "Lyrica 20",
      generic_name: "Pregabalin",
      dose: "20 mg",
      price_EGP: 101.21
    },
    {
      id: 21,
      specialty: "Dermatologist",
      brand_name: "Coumadin 21",
      generic_name: "Warfarin",
      dose: "20 mg",
      price_EGP: 86.68
    },
    {
      id: 22,
      specialty: "Oncologist",
      brand_name: "Sensodyne 22",
      generic_name: "Potassium Nitrate",
      dose: "5 mg",
      price_EGP: 79.94
    },
    {
      id: 23,
      specialty: "ENT",
      brand_name: "Zoloft 23",
      generic_name: "Sertraline",
      dose: "20 mg",
      price_EGP: 56.65
    },
    {
      id: 24,
      specialty: "Gastroenterologist",
      brand_name: "Cialis 24",
      generic_name: "Tadalafil",
      dose: "100 mg",
      price_EGP: 161.78
    },
    {
      id: 25,
      specialty: "Pulmonologist",
      brand_name: "Panadol 25",
      generic_name: "Acetaminophen",
      dose: "20 mg",
      price_EGP: 70.13
    },
    {
      id: 26,
      specialty: "Nephrologist",
      brand_name: "Zoloft 26",
      generic_name: "Sertraline",
      dose: "100 mg",
      price_EGP: 168.46
    },
    {
      id: 27,
      specialty: "Endocrinologist",
      brand_name: "Lyrica 27",
      generic_name: "Pregabalin",
      dose: "20 mg",
      price_EGP: 139.67
    },
    {
      id: 28,
      specialty: "Neurologist",
      brand_name: "Ventolin 28",
      generic_name: "Salbutamol",
      dose: "10 mg",
      price_EGP: 51.82
    },
    {
      id: 29,
      specialty: "Rheumatologist",
      brand_name: "Accutane 29",
      generic_name: "Isotretinoin",
      dose: "10 mg",
      price_EGP: 152.2
    },
    {
      id: 30,
      specialty: "Oncologist",
      brand_name: "Herceptin 30",
      generic_name: "Trastuzumab",
      dose: "20 mg",
      price_EGP: 66.02
    },
    {
      id: 31,
      specialty: "ENT",
      brand_name: "Ventolin 31",
      generic_name: "Salbutamol",
      dose: "20 mg",
      price_EGP: 56.71
    },
    {
      id: 32,
      specialty: "Oncologist",
      brand_name: "Xalatan 32",
      generic_name: "Latanoprost",
      dose: "50 mg",
      price_EGP: 190.84
    },
    {
      id: 33,
      specialty: "Allergist",
      brand_name: "Claritin 33",
      generic_name: "Loratadine",
      dose: "20 mg",
      price_EGP: 17.13
    },
    {
      id: 34,
      specialty: "Cardiologist",
      brand_name: "Panadol 34",
      generic_name: "Acetaminophen",
      dose: "100 mg",
      price_EGP: 153.16
    },
    {
      id: 35,
      specialty: "Dermatologist",
      brand_name: "Lasix 35",
      generic_name: "Furosemide",
      dose: "5 mg",
      price_EGP: 19.37
    },
    {
      id: 36,
      specialty: "Orthopedic",
      brand_name: "Nexium 36",
      generic_name: "Esomeprazole",
      dose: "20 mg",
      price_EGP: 59.22
    },
    {
      id: 37,
      specialty: "Gastroenterologist",
      brand_name: "Cialis 37",
      generic_name: "Tadalafil",
      dose: "5 mg",
      price_EGP: 131.11
    },
    {
      id: 38,
      specialty: "Ophthalmologist",
      brand_name: "Lyrica 38",
      generic_name: "Pregabalin",
      dose: "100 mg",
      price_EGP: 8.78
    },
    {
      id: 39,
      specialty: "Nephrologist",
      brand_name: "Herceptin 39",
      generic_name: "Trastuzumab",
      dose: "5 mg",
      price_EGP: 139.44
    },
    {
      id: 40,
      specialty: "General Practitioner",
      brand_name: "Cialis 40",
      generic_name: "Tadalafil",
      dose: "20 mg",
      price_EGP: 128.49
    },
    {
      id: 41,
      specialty: "Oncologist",
      brand_name: "Femara 41",
      generic_name: "Letrozole",
      dose: "50 mg",
      price_EGP: 101.07
    },
    {
      id: 42,
      specialty: "Orthopedic",
      brand_name: "Sensodyne 42",
      generic_name: "Potassium Nitrate",
      dose: "100 mg",
      price_EGP: 62.6
    },
    {
      id: 43,
      specialty: "ENT",
      brand_name: "Lasix 43",
      generic_name: "Furosemide",
      dose: "50 mg",
      price_EGP: 174.11
    },
    {
      id: 44,
      specialty: "Orthopedic",
      brand_name: "Methotrexate 44",
      generic_name: "Methotrexate",
      dose: "20 mg",
      price_EGP: 84.73
    },
    {
      id: 45,
      specialty: "Gynecologist",
      brand_name: "Accutane 45",
      generic_name: "Isotretinoin",
      dose: "10 mg",
      price_EGP: 84.48
    },
    {
      id: 46,
      specialty: "Ophthalmologist",
      brand_name: "Sensodyne 46",
      generic_name: "Potassium Nitrate",
      dose: "5 mg",
      price_EGP: 198.58
    },
    {
      id: 47,
      specialty: "Orthopedic",
      brand_name: "Lipitor 47",
      generic_name: "Atorvastatin",
      dose: "20 mg",
      price_EGP: 157.84
    },
    {
      id: 48,
      specialty: "Neurologist",
      brand_name: "Paracetamol 48",
      generic_name: "Acetaminophen",
      dose: "5 mg",
      price_EGP: 104.0
    },
    {
      id: 49,
      specialty: "Psychiatrist",
      brand_name: "Femara 49",
      generic_name: "Letrozole",
      dose: "50 mg",
      price_EGP: 9.82
    },
    {
      id: 50,
      specialty: "Cardiologist",
      brand_name: "Claritin 50",
      generic_name: "Loratadine",
      dose: "100 mg",
      price_EGP: 25.94
    },
    {
      id: 51,
      specialty: "Neurologist",
      brand_name: "Glucophage 51",
      generic_name: "Metformin",
      dose: "20 mg",
      price_EGP: 189.42
    },
    {
      id: 52,
      specialty: "Psychiatrist",
      brand_name: "Paracetamol 52",
      generic_name: "Acetaminophen",
      dose: "5 mg",
      price_EGP: 31.13
    },
    {
      id: 53,
      specialty: "Rheumatologist",
      brand_name: "Paracetamol 53",
      generic_name: "Acetaminophen",
      dose: "20 mg",
      price_EGP: 92.85
    },
    {
      id: 54,
      specialty: "Urologist",
      brand_name: "Cialis 54",
      generic_name: "Tadalafil",
      dose: "50 mg",
      price_EGP: 30.83
    },
    {
      id: 55,
      specialty: "Allergist",
      brand_name: "Herceptin 55",
      generic_name: "Trastuzumab",
      dose: "5 mg",
      price_EGP: 60.85
    },
    {
      id: 56,
      specialty: "Dermatologist",
      brand_name: "Nexium 56",
      generic_name: "Esomeprazole",
      dose: "20 mg",
      price_EGP: 13.99
    },
    {
      id: 57,
      specialty: "Cardiologist",
      brand_name: "Methotrexate 57",
      generic_name: "Methotrexate",
      dose: "100 mg",
      price_EGP: 38.21
    },
    {
      id: 58,
      specialty: "Pediatrician",
      brand_name: "Claritin 58",
      generic_name: "Loratadine",
      dose: "5 mg",
      price_EGP: 174.42
    },
    {
      id: 59,
      specialty: "Endocrinologist",
      brand_name: "Lipitor 59",
      generic_name: "Atorvastatin",
      dose: "5 mg",
      price_EGP: 31.83
    },
    {
      id: 60,
      specialty: "Dermatologist",
      brand_name: "Sensodyne 60",
      generic_name: "Potassium Nitrate",
      dose: "100 mg",
      price_EGP: 153.14
    },
    {
      id: 61,
      specialty: "Gastroenterologist",
      brand_name: "Panadol 61",
      generic_name: "Acetaminophen",
      dose: "5 mg",
      price_EGP: 94.19
    },
    {
      id: 62,
      specialty: "Cardiologist",
      brand_name: "Nexium 62",
      generic_name: "Esomeprazole",
      dose: "5 mg",
      price_EGP: 106.88
    },
    {
      id: 63,
      specialty: "Orthopedic",
      brand_name: "Methotrexate 63",
      generic_name: "Methotrexate",
      dose: "20 mg",
      price_EGP: 83.41
    },
    {
      id: 64,
      specialty: "Ophthalmologist",
      brand_name: "Paracetamol 64",
      generic_name: "Acetaminophen",
      dose: "50 mg",
      price_EGP: 42.64
    },
    {
      id: 65,
      specialty: "Orthopedic",
      brand_name: "Cialis 65",
      generic_name: "Tadalafil",
      dose: "10 mg",
      price_EGP: 111.42
    },
    {
      id: 66,
      specialty: "ENT",
      brand_name: "Accutane 66",
      generic_name: "Isotretinoin",
      dose: "100 mg",
      price_EGP: 8.77
    },
    {
      id: 67,
      specialty: "Ophthalmologist",
      brand_name: "Methotrexate 67",
      generic_name: "Methotrexate",
      dose: "20 mg",
      price_EGP: 5.61
    },
    {
      id: 68,
      specialty: "Orthopedic",
      brand_name: "Coumadin 68",
      generic_name: "Warfarin",
      dose: "100 mg",
      price_EGP: 153.87
    },
    {
      id: 69,
      specialty: "Gynecologist",
      brand_name: "Paracetamol 69",
      generic_name: "Acetaminophen",
      dose: "5 mg",
      price_EGP: 61.19
    },
    {
      id: 70,
      specialty: "Allergist",
      brand_name: "Lasix 70",
      generic_name: "Furosemide",
      dose: "50 mg",
      price_EGP: 26.19
    },
    {
      id: 71,
      specialty: "Gynecologist",
      brand_name: "Voltaren 71",
      generic_name: "Diclofenac",
      dose: "100 mg",
      price_EGP: 9.21
    },
    {
      id: 72,
      specialty: "Neurologist",
      brand_name: "Lasix 72",
      generic_name: "Furosemide",
      dose: "5 mg",
      price_EGP: 19.41
    },
    {
      id: 73,
      specialty: "Cardiologist",
      brand_name: "Lasix 73",
      generic_name: "Furosemide",
      dose: "10 mg",
      price_EGP: 172.52
    },
    {
      id: 74,
      specialty: "Oncologist",
      brand_name: "Femara 74",
      generic_name: "Letrozole",
      dose: "5 mg",
      price_EGP: 31.06
    },
    {
      id: 75,
      specialty: "Gynecologist",
      brand_name: "Coumadin 75",
      generic_name: "Warfarin",
      dose: "50 mg",
      price_EGP: 146.57
    },
    {
      id: 76,
      specialty: "Nephrologist",
      brand_name: "Voltaren 76",
      generic_name: "Diclofenac",
      dose: "50 mg",
      price_EGP: 76.66
    },
    {
      id: 77,
      specialty: "Ophthalmologist",
      brand_name: "Femara 77",
      generic_name: "Letrozole",
      dose: "100 mg",
      price_EGP: 172.14
    },
    {
      id: 78,
      specialty: "Orthopedic",
      brand_name: "Cialis 78",
      generic_name: "Tadalafil",
      dose: "50 mg",
      price_EGP: 91.35
    },
    {
      id: 79,
      specialty: "Oncologist",
      brand_name: "Glucophage 79",
      generic_name: "Metformin",
      dose: "50 mg",
      price_EGP: 176.05
    },
    {
      id: 80,
      specialty: "Endocrinologist",
      brand_name: "Cialis 80",
      generic_name: "Tadalafil",
      dose: "20 mg",
      price_EGP: 131.53
    },
    {
      id: 81,
      specialty: "Endocrinologist",
      brand_name: "Sensodyne 81",
      generic_name: "Potassium Nitrate",
      dose: "20 mg",
      price_EGP: 160.65
    },
    {
      id: 82,
      specialty: "Ophthalmologist",
      brand_name: "Glucophage 82",
      generic_name: "Metformin",
      dose: "10 mg",
      price_EGP: 151.77
    },
    {
      id: 83,
      specialty: "Pulmonologist",
      brand_name: "Lyrica 83",
      generic_name: "Pregabalin",
      dose: "10 mg",
      price_EGP: 190.81
    },
    {
      id: 84,
      specialty: "Pulmonologist",
      brand_name: "Ventolin 84",
      generic_name: "Salbutamol",
      dose: "10 mg",
      price_EGP: 23.57
    },
    {
      id: 85,
      specialty: "Ophthalmologist",
      brand_name: "Ventolin 85",
      generic_name: "Salbutamol",
      dose: "50 mg",
      price_EGP: 29.47
    },
    {
      id: 86,
      specialty: "Hematologist",
      brand_name: "Methotrexate 86",
      generic_name: "Methotrexate",
      dose: "20 mg",
      price_EGP: 49.22
    },
    {
      id: 87,
      specialty: "Rheumatologist",
      brand_name: "Cialis 87",
      generic_name: "Tadalafil",
      dose: "20 mg",
      price_EGP: 182.78
    },
    {
      id: 88,
      specialty: "Nephrologist",
      brand_name: "Augmentin 88",
      generic_name: "Amoxicillin/Clavulanic Acid",
      dose: "100 mg",
      price_EGP: 154.39
    },
    {
      id: 89,
      specialty: "Nephrologist",
      brand_name: "Herceptin 89",
      generic_name: "Trastuzumab",
      dose: "20 mg",
      price_EGP: 40.99
    },
    {
      id: 90,
      specialty: "Hematologist",
      brand_name: "Lyrica 90",
      generic_name: "Pregabalin",
      dose: "5 mg",
      price_EGP: 124.34
    },
    {
      id: 91,
      specialty: "Psychiatrist",
      brand_name: "Herceptin 91",
      generic_name: "Trastuzumab",
      dose: "10 mg",
      price_EGP: 153.47
    },
    {
      id: 92,
      specialty: "Endocrinologist",
      brand_name: "Lipitor 92",
      generic_name: "Atorvastatin",
      dose: "100 mg",
      price_EGP: 161.59
    },
    {
      id: 93,
      specialty: "Cardiologist",
      brand_name: "Ventolin 93",
      generic_name: "Salbutamol",
      dose: "5 mg",
      price_EGP: 185.51
    },
    {
      id: 94,
      specialty: "Orthopedic",
      brand_name: "Ventolin 94",
      generic_name: "Salbutamol",
      dose: "5 mg",
      price_EGP: 158.54
    },
    {
      id: 95,
      specialty: "Dermatologist",
      brand_name: "Ventolin 95",
      generic_name: "Salbutamol",
      dose: "50 mg",
      price_EGP: 22.76
    },
    {
      id: 96,
      specialty: "Pediatrician",
      brand_name: "Herceptin 96",
      generic_name: "Trastuzumab",
      dose: "20 mg",
      price_EGP: 21.58
    },
    {
      id: 97,
      specialty: "Psychiatrist",
      brand_name: "Panadol 97",
      generic_name: "Acetaminophen",
      dose: "10 mg",
      price_EGP: 135.4
    },
    {
      id: 98,
      specialty: "Cardiologist",
      brand_name: "Femara 98",
      generic_name: "Letrozole",
      dose: "5 mg",
      price_EGP: 17.0
    },
    {
      id: 99,
      specialty: "Gastroenterologist",
      brand_name: "Augmentin 99",
      generic_name: "Amoxicillin/Clavulanic Acid",
      dose: "100 mg",
      price_EGP: 71.48
    },
    {
      id: 100,
      specialty: "Pulmonologist",
      brand_name: "Lasix 100",
      generic_name: "Furosemide",
      dose: "5 mg",
      price_EGP: 152.17
    },
    {
      id: 101,
      specialty: "Psychiatrist",
      brand_name: "Claritin 101",
      generic_name: "Loratadine",
      dose: "100 mg",
      price_EGP: 6.16
    },
    {
      id: 102,
      specialty: "ENT",
      brand_name: "Sensodyne 102",
      generic_name: "Potassium Nitrate",
      dose: "5 mg",
      price_EGP: 12.85
    },
    {
      id: 103,
      specialty: "Hematologist",
      brand_name: "Lyrica 103",
      generic_name: "Pregabalin",
      dose: "50 mg",
      price_EGP: 74.78
    },
    {
      id: 104,
      specialty: "Orthopedic",
      brand_name: "Panadol 104",
      generic_name: "Acetaminophen",
      dose: "5 mg",
      price_EGP: 45.09
    },
    {
      id: 105,
      specialty: "Pediatrician",
      brand_name: "Femara 105",
      generic_name: "Letrozole",
      dose: "20 mg",
      price_EGP: 49.88
    },
    {
      id: 106,
      specialty: "Urologist",
      brand_name: "Methotrexate 106",
      generic_name: "Methotrexate",
      dose: "100 mg",
      price_EGP: 177.55
    },
    {
      id: 107,
      specialty: "Endocrinologist",
      brand_name: "Herceptin 107",
      generic_name: "Trastuzumab",
      dose: "100 mg",
      price_EGP: 13.84
    },
    {
      id: 108,
      specialty: "Dentist",
      brand_name: "Xalatan 108",
      generic_name: "Latanoprost",
      dose: "5 mg",
      price_EGP: 168.51
    },
    {
      id: 109,
      specialty: "Endocrinologist",
      brand_name: "Coumadin 109",
      generic_name: "Warfarin",
      dose: "20 mg",
      price_EGP: 75.15
    },
    {
      id: 110,
      specialty: "Dermatologist",
      brand_name: "Paracetamol 110",
      generic_name: "Acetaminophen",
      dose: "50 mg",
      price_EGP: 38.62
    },
    {
      id: 111,
      specialty: "Pulmonologist",
      brand_name: "Paracetamol 111",
      generic_name: "Acetaminophen",
      dose: "50 mg",
      price_EGP: 19.37
    },
    {
      id: 112,
      specialty: "Gastroenterologist",
      brand_name: "Paracetamol 112",
      generic_name: "Acetaminophen",
      dose: "5 mg",
      price_EGP: 34.66
    },
    {
      id: 113,
      specialty: "Pulmonologist",
      brand_name: "Paracetamol 113",
      generic_name: "Acetaminophen",
      dose: "5 mg",
      price_EGP: 73.04
    },
    {
      id: 114,
      specialty: "Hematologist",
      brand_name: "Glucophage 114",
      generic_name: "Metformin",
      dose: "20 mg",
      price_EGP: 125.16
    },
    {
      id: 115,
      specialty: "Pulmonologist",
      brand_name: "Cialis 115",
      generic_name: "Tadalafil",
      dose: "5 mg",
      price_EGP: 61.79
    },
    {
      id: 116,
      specialty: "Urologist",
      brand_name: "Lasix 116",
      generic_name: "Furosemide",
      dose: "10 mg",
      price_EGP: 82.5
    },
    {
      id: 117,
      specialty: "Neurologist",
      brand_name: "Paracetamol 117",
      generic_name: "Acetaminophen",
      dose: "100 mg",
      price_EGP: 199.21
    },
    {
      id: 118,
      specialty: "Rheumatologist",
      brand_name: "Augmentin 118",
      generic_name: "Amoxicillin/Clavulanic Acid",
      dose: "5 mg",
      price_EGP: 161.17
    },
    {
      id: 119,
      specialty: "Rheumatologist",
      brand_name: "Herceptin 119",
      generic_name: "Trastuzumab",
      dose: "5 mg",
      price_EGP: 16.36
    },
    {
      id: 120,
      specialty: "Pulmonologist",
      brand_name: "Sensodyne 120",
      generic_name: "Potassium Nitrate",
      dose: "10 mg",
      price_EGP: 155.14
    },
    {
      id: 121,
      specialty: "Cardiologist",
      brand_name: "Glucophage 121",
      generic_name: "Metformin",
      dose: "20 mg",
      price_EGP: 89.12
    },
    {
      id: 122,
      specialty: "Hematologist",
      brand_name: "Lyrica 122",
      generic_name: "Pregabalin",
      dose: "10 mg",
      price_EGP: 63.02
    },
    {
      id: 123,
      specialty: "Hematologist",
      brand_name: "Zoloft 123",
      generic_name: "Sertraline",
      dose: "10 mg",
      price_EGP: 78.32
    },
    {
      id: 124,
      specialty: "Neurologist",
      brand_name: "Sensodyne 124",
      generic_name: "Potassium Nitrate",
      dose: "10 mg",
      price_EGP: 134.33
    },
    {
      id: 125,
      specialty: "Nephrologist",
      brand_name: "Cialis 125",
      generic_name: "Tadalafil",
      dose: "100 mg",
      price_EGP: 128.96
    },
    {
      id: 126,
      specialty: "General Practitioner",
      brand_name: "Claritin 126",
      generic_name: "Loratadine",
      dose: "20 mg",
      price_EGP: 28.22
    },
    {
      id: 127,
      specialty: "Oncologist",
      brand_name: "Zoloft 127",
      generic_name: "Sertraline",
      dose: "10 mg",
      price_EGP: 86.12
    },
    {
      id: 128,
      specialty: "Dermatologist",
      brand_name: "Lipitor 128",
      generic_name: "Atorvastatin",
      dose: "100 mg",
      price_EGP: 118.8
    },
    {
      id: 129,
      specialty: "Cardiologist",
      brand_name: "Glucophage 129",
      generic_name: "Metformin",
      dose: "50 mg",
      price_EGP: 155.03
    },
    {
      id: 130,
      specialty: "Oncologist",
      brand_name: "Sensodyne 130",
      generic_name: "Potassium Nitrate",
      dose: "20 mg",
      price_EGP: 32.97
    },
    {
      id: 131,
      specialty: "Neurologist",
      brand_name: "Coumadin 131",
      generic_name: "Warfarin",
      dose: "100 mg",
      price_EGP: 98.32
    },
    {
      id: 132,
      specialty: "Gastroenterologist",
      brand_name: "Femara 132",
      generic_name: "Letrozole",
      dose: "20 mg",
      price_EGP: 63.73
    },
    {
      id: 133,
      specialty: "Neurologist",
      brand_name: "Lyrica 133",
      generic_name: "Pregabalin",
      dose: "20 mg",
      price_EGP: 160.38
    },
    {
      id: 134,
      specialty: "General Practitioner",
      brand_name: "Claritin 134",
      generic_name: "Loratadine",
      dose: "50 mg",
      price_EGP: 44.98
    },
    {
      id: 135,
      specialty: "Gynecologist",
      brand_name: "Methotrexate 135",
      generic_name: "Methotrexate",
      dose: "5 mg",
      price_EGP: 54.02
    },
    {
      id: 136,
      specialty: "Dentist",
      brand_name: "Sensodyne 136",
      generic_name: "Potassium Nitrate",
      dose: "100 mg",
      price_EGP: 188.22
    },
    {
      id: 137,
      specialty: "Gynecologist",
      brand_name: "Accutane 137",
      generic_name: "Isotretinoin",
      dose: "10 mg",
      price_EGP: 113.1
    },
    {
      id: 138,
      specialty: "Oncologist",
      brand_name: "Nexium 138",
      generic_name: "Esomeprazole",
      dose: "50 mg",
      price_EGP: 51.1
    },
    {
      id: 139,
      specialty: "Gynecologist",
      brand_name: "Paracetamol 139",
      generic_name: "Acetaminophen",
      dose: "5 mg",
      price_EGP: 75.07
    },
    {
      id: 140,
      specialty: "Endocrinologist",
      brand_name: "Coumadin 140",
      generic_name: "Warfarin",
      dose: "10 mg",
      price_EGP: 10.16
    },
    {
      id: 141,
      specialty: "Neurologist",
      brand_name: "Cialis 141",
      generic_name: "Tadalafil",
      dose: "20 mg",
      price_EGP: 15.75
    },
    {
      id: 142,
      specialty: "Endocrinologist",
      brand_name: "Claritin 142",
      generic_name: "Loratadine",
      dose: "5 mg",
      price_EGP: 164.8
    },
    {
      id: 143,
      specialty: "Rheumatologist",
      brand_name: "Lipitor 143",
      generic_name: "Atorvastatin",
      dose: "50 mg",
      price_EGP: 102.44
    },
    {
      id: 144,
      specialty: "Gynecologist",
      brand_name: "Zoloft 144",
      generic_name: "Sertraline",
      dose: "20 mg",
      price_EGP: 70.4
    },
    {
      id: 145,
      specialty: "Endocrinologist",
      brand_name: "Nexium 145",
      generic_name: "Esomeprazole",
      dose: "50 mg",
      price_EGP: 198.27
    },
    {
      id: 146,
      specialty: "Endocrinologist",
      brand_name: "Glucophage 146",
      generic_name: "Metformin",
      dose: "5 mg",
      price_EGP: 83.56
    },
    {
      id: 147,
      specialty: "Psychiatrist",
      brand_name: "Augmentin 147",
      generic_name: "Amoxicillin/Clavulanic Acid",
      dose: "5 mg",
      price_EGP: 93.96
    },
    {
      id: 148,
      specialty: "Oncologist",
      brand_name: "Coumadin 148",
      generic_name: "Warfarin",
      dose: "5 mg",
      price_EGP: 69.3
    },
    {
      id: 149,
      specialty: "Dermatologist",
      brand_name: "Coumadin 149",
      generic_name: "Warfarin",
      dose: "20 mg",
      price_EGP: 146.25
    },
    {
      id: 150,
      specialty: "Psychiatrist",
      brand_name: "Accutane 150",
      generic_name: "Isotretinoin",
      dose: "10 mg",
      price_EGP: 69.72
    },
    {
      id: 151,
      specialty: "Gynecologist",
      brand_name: "Zoloft 151",
      generic_name: "Sertraline",
      dose: "100 mg",
      price_EGP: 99.32
    },
    {
      id: 152,
      specialty: "Nephrologist",
      brand_name: "Claritin 152",
      generic_name: "Loratadine",
      dose: "20 mg",
      price_EGP: 139.82
    },
    {
      id: 153,
      specialty: "Pulmonologist",
      brand_name: "Lasix 153",
      generic_name: "Furosemide",
      dose: "100 mg",
      price_EGP: 178.37
    },
    {
      id: 154,
      specialty: "Pulmonologist",
      brand_name: "Claritin 154",
      generic_name: "Loratadine",
      dose: "20 mg",
      price_EGP: 71.09
    },
    {
      id: 155,
      specialty: "Hematologist",
      brand_name: "Sensodyne 155",
      generic_name: "Potassium Nitrate",
      dose: "50 mg",
      price_EGP: 86.65
    },
    {
      id: 156,
      specialty: "Orthopedic",
      brand_name: "Xalatan 156",
      generic_name: "Latanoprost",
      dose: "5 mg",
      price_EGP: 130.43
    },
    {
      id: 157,
      specialty: "Cardiologist",
      brand_name: "Accutane 157",
      generic_name: "Isotretinoin",
      dose: "20 mg",
      price_EGP: 28.0
    },
    {
      id: 158,
      specialty: "Endocrinologist",
      brand_name: "Accutane 158",
      generic_name: "Isotretinoin",
      dose: "20 mg",
      price_EGP: 27.55
    },
    {
      id: 159,
      specialty: "Neurologist",
      brand_name: "Ventolin 159",
      generic_name: "Salbutamol",
      dose: "20 mg",
      price_EGP: 43.91
    },
    {
      id: 160,
      specialty: "Pediatrician",
      brand_name: "Lipitor 160",
      generic_name: "Atorvastatin",
      dose: "100 mg",
      price_EGP: 195.58
    },
    {
      id: 161,
      specialty: "Ophthalmologist",
      brand_name: "Accutane 161",
      generic_name: "Isotretinoin",
      dose: "100 mg",
      price_EGP: 50.41
    },
    {
      id: 162,
      specialty: "Rheumatologist",
      brand_name: "Coumadin 162",
      generic_name: "Warfarin",
      dose: "5 mg",
      price_EGP: 29.28
    },
    {
      id: 163,
      specialty: "Dermatologist",
      brand_name: "Cialis 163",
      generic_name: "Tadalafil",
      dose: "10 mg",
      price_EGP: 199.63
    },
    {
      id: 164,
      specialty: "Cardiologist",
      brand_name: "Nexium 164",
      generic_name: "Esomeprazole",
      dose: "20 mg",
      price_EGP: 7.26
    },
    {
      id: 165,
      specialty: "Gastroenterologist",
      brand_name: "Nexium 165",
      generic_name: "Esomeprazole",
      dose: "5 mg",
      price_EGP: 131.61
    },
    {
      id: 166,
      specialty: "Psychiatrist",
      brand_name: "Voltaren 166",
      generic_name: "Diclofenac",
      dose: "100 mg",
      price_EGP: 131.58
    },
    {
      id: 167,
      specialty: "Pulmonologist",
      brand_name: "Sensodyne 167",
      generic_name: "Potassium Nitrate",
      dose: "100 mg",
      price_EGP: 156.15
    },
    {
      id: 168,
      specialty: "Rheumatologist",
      brand_name: "Nexium 168",
      generic_name: "Esomeprazole",
      dose: "20 mg",
      price_EGP: 90.65
    },
    {
      id: 169,
      specialty: "Oncologist",
      brand_name: "Coumadin 169",
      generic_name: "Warfarin",
      dose: "100 mg",
      price_EGP: 64.02
    },
    {
      id: 170,
      specialty: "Neurologist",
      brand_name: "Claritin 170",
      generic_name: "Loratadine",
      dose: "100 mg",
      price_EGP: 199.24
    },
    {
      id: 171,
      specialty: "General Practitioner",
      brand_name: "Claritin 171",
      generic_name: "Loratadine",
      dose: "50 mg",
      price_EGP: 15.21
    },
    {
      id: 172,
      specialty: "Dermatologist",
      brand_name: "Accutane 172",
      generic_name: "Isotretinoin",
      dose: "5 mg",
      price_EGP: 47.61
    },
    {
      id: 173,
      specialty: "Pediatrician",
      brand_name: "Lyrica 173",
      generic_name: "Pregabalin",
      dose: "20 mg",
      price_EGP: 179.13
    },
    {
      id: 174,
      specialty: "Ophthalmologist",
      brand_name: "Methotrexate 174",
      generic_name: "Methotrexate",
      dose: "5 mg",
      price_EGP: 141.94
    },
    {
      id: 175,
      specialty: "Oncologist",
      brand_name: "Nexium 175",
      generic_name: "Esomeprazole",
      dose: "100 mg",
      price_EGP: 148.2
    },
    {
      id: 176,
      specialty: "Oncologist",
      brand_name: "Nexium 176",
      generic_name: "Esomeprazole",
      dose: "100 mg",
      price_EGP: 35.71
    },
    {
      id: 177,
      specialty: "Gastroenterologist",
      brand_name: "Paracetamol 177",
      generic_name: "Acetaminophen",
      dose: "100 mg",
      price_EGP: 158.04
    },
    {
      id: 178,
      specialty: "Allergist",
      brand_name: "Lipitor 178",
      generic_name: "Atorvastatin",
      dose: "10 mg",
      price_EGP: 159.15
    },
    {
      id: 179,
      specialty: "Pediatrician",
      brand_name: "Accutane 179",
      generic_name: "Isotretinoin",
      dose: "20 mg",
      price_EGP: 151.69
    },
    {
      id: 180,
      specialty: "General Practitioner",
      brand_name: "Zoloft 180",
      generic_name: "Sertraline",
      dose: "50 mg",
      price_EGP: 174.64
    },
    {
      id: 181,
      specialty: "Gynecologist",
      brand_name: "Methotrexate 181",
      generic_name: "Methotrexate",
      dose: "20 mg",
      price_EGP: 178.34
    },
    {
      id: 182,
      specialty: "Allergist",
      brand_name: "Herceptin 182",
      generic_name: "Trastuzumab",
      dose: "50 mg",
      price_EGP: 40.86
    },
    {
      id: 183,
      specialty: "Pediatrician",
      brand_name: "Claritin 183",
      generic_name: "Loratadine",
      dose: "10 mg",
      price_EGP: 90.53
    },
    {
      id: 184,
      specialty: "Cardiologist",
      brand_name: "Augmentin 184",
      generic_name: "Amoxicillin/Clavulanic Acid",
      dose: "10 mg",
      price_EGP: 86.39
    },
    {
      id: 185,
      specialty: "Nephrologist",
      brand_name: "Herceptin 185",
      generic_name: "Trastuzumab",
      dose: "20 mg",
      price_EGP: 43.95
    },
    {
      id: 186,
      specialty: "Orthopedic",
      brand_name: "Lasix 186",
      generic_name: "Furosemide",
      dose: "10 mg",
      price_EGP: 95.31
    },
    {
      id: 187,
      specialty: "Ophthalmologist",
      brand_name: "Sensodyne 187",
      generic_name: "Potassium Nitrate",
      dose: "5 mg",
      price_EGP: 185.73
    },
    {
      id: 188,
      specialty: "Nephrologist",
      brand_name: "Panadol 188",
      generic_name: "Acetaminophen",
      dose: "50 mg",
      price_EGP: 37.91
    },
    {
      id: 189,
      specialty: "Gynecologist",
      brand_name: "Xalatan 189",
      generic_name: "Latanoprost",
      dose: "5 mg",
      price_EGP: 194.25
    },
    {
      id: 190,
      specialty: "Rheumatologist",
      brand_name: "Lipitor 190",
      generic_name: "Atorvastatin",
      dose: "20 mg",
      price_EGP: 104.6
    },
    {
      id: 191,
      specialty: "Pulmonologist",
      brand_name: "Femara 191",
      generic_name: "Letrozole",
      dose: "20 mg",
      price_EGP: 35.56
    },
    {
      id: 192,
      specialty: "Neurologist",
      brand_name: "Paracetamol 192",
      generic_name: "Acetaminophen",
      dose: "5 mg",
      price_EGP: 117.49
    },
    {
      id: 193,
      specialty: "Allergist",
      brand_name: "Panadol 193",
      generic_name: "Acetaminophen",
      dose: "50 mg",
      price_EGP: 153.06
    },
    {
      id: 194,
      specialty: "Ophthalmologist",
      brand_name: "Sensodyne 194",
      generic_name: "Potassium Nitrate",
      dose: "10 mg",
      price_EGP: 68.14
    },
    {
      id: 195,
      specialty: "Rheumatologist",
      brand_name: "Claritin 195",
      generic_name: "Loratadine",
      dose: "50 mg",
      price_EGP: 51.79
    },
    {
      id: 196,
      specialty: "Psychiatrist",
      brand_name: "Lyrica 196",
      generic_name: "Pregabalin",
      dose: "20 mg",
      price_EGP: 60.08
    },
    {
      id: 197,
      specialty: "Cardiologist",
      brand_name: "Femara 197",
      generic_name: "Letrozole",
      dose: "10 mg",
      price_EGP: 37.09
    },
    {
      id: 198,
      specialty: "Rheumatologist",
      brand_name: "Lyrica 198",
      generic_name: "Pregabalin",
      dose: "20 mg",
      price_EGP: 102.7
    },
    {
      id: 199,
      specialty: "General Practitioner",
      brand_name: "Lyrica 199",
      generic_name: "Pregabalin",
      dose: "50 mg",
      price_EGP: 47.83
    },
    {
      id: 200,
      specialty: "Gynecologist",
      brand_name: "Panadol 200",
      generic_name: "Acetaminophen",
      dose: "100 mg",
      price_EGP: 20.1
    },
    {
      id: 201,
      specialty: "Gynecologist",
      brand_name: "Lasix 201",
      generic_name: "Furosemide",
      dose: "100 mg",
      price_EGP: 148.13
    },
    {
      id: 202,
      specialty: "Psychiatrist",
      brand_name: "Cialis 202",
      generic_name: "Tadalafil",
      dose: "10 mg",
      price_EGP: 124.2
    },
    {
      id: 203,
      specialty: "Gynecologist",
      brand_name: "Lasix 203",
      generic_name: "Furosemide",
      dose: "10 mg",
      price_EGP: 68.21
    },
    {
      id: 204,
      specialty: "Neurologist",
      brand_name: "Lyrica 204",
      generic_name: "Pregabalin",
      dose: "5 mg",
      price_EGP: 80.54
    },
    {
      id: 205,
      specialty: "Neurologist",
      brand_name: "Femara 205",
      generic_name: "Letrozole",
      dose: "20 mg",
      price_EGP: 15.22
    },
    {
      id: 206,
      specialty: "Oncologist",
      brand_name: "Accutane 206",
      generic_name: "Isotretinoin",
      dose: "10 mg",
      price_EGP: 61.85
    },
    {
      id: 207,
      specialty: "Nephrologist",
      brand_name: "Augmentin 207",
      generic_name: "Amoxicillin/Clavulanic Acid",
      dose: "50 mg",
      price_EGP: 95.27
    },
    {
      id: 208,
      specialty: "ENT",
      brand_name: "Augmentin 208",
      generic_name: "Amoxicillin/Clavulanic Acid",
      dose: "20 mg",
      price_EGP: 125.7
    },
    {
      id: 209,
      specialty: "Psychiatrist",
      brand_name: "Paracetamol 209",
      generic_name: "Acetaminophen",
      dose: "100 mg",
      price_EGP: 28.0
    },
    {
      id: 210,
      specialty: "Cardiologist",
      brand_name: "Panadol 210",
      generic_name: "Acetaminophen",
      dose: "50 mg",
      price_EGP: 155.74
    },
    {
      id: 211,
      specialty: "Nephrologist",
      brand_name: "Panadol 211",
      generic_name: "Acetaminophen",
      dose: "20 mg",
      price_EGP: 163.92
    },
    {
      id: 212,
      specialty: "Urologist",
      brand_name: "Voltaren 212",
      generic_name: "Diclofenac",
      dose: "50 mg",
      price_EGP: 129.69
    },
    {
      id: 213,
      specialty: "Nephrologist",
      brand_name: "Panadol 213",
      generic_name: "Acetaminophen",
      dose: "10 mg",
      price_EGP: 38.44
    },
    {
      id: 214,
      specialty: "Nephrologist",
      brand_name: "Panadol 214",
      generic_name: "Acetaminophen",
      dose: "20 mg",
      price_EGP: 181.66
    },
    {
      id: 215,
      specialty: "General Practitioner",
      brand_name: "Sensodyne 215",
      generic_name: "Potassium Nitrate",
      dose: "10 mg",
      price_EGP: 178.55
    },
    {
      id: 216,
      specialty: "Cardiologist",
      brand_name: "Accutane 216",
      generic_name: "Isotretinoin",
      dose: "100 mg",
      price_EGP: 140.67
    },
    {
      id: 217,
      specialty: "Psychiatrist",
      brand_name: "Accutane 217",
      generic_name: "Isotretinoin",
      dose: "5 mg",
      price_EGP: 196.29
    },
    {
      id: 218,
      specialty: "Oncologist",
      brand_name: "Paracetamol 218",
      generic_name: "Acetaminophen",
      dose: "5 mg",
      price_EGP: 108.24
    },
    {
      id: 219,
      specialty: "Gastroenterologist",
      brand_name: "Sensodyne 219",
      generic_name: "Potassium Nitrate",
      dose: "10 mg",
      price_EGP: 176.22
    },
    {
      id: 220,
      specialty: "Pediatrician",
      brand_name: "Lipitor 220",
      generic_name: "Atorvastatin",
      dose: "5 mg",
      price_EGP: 159.68
    },
    {
      id: 221,
      specialty: "Gynecologist",
      brand_name: "Lyrica 221",
      generic_name: "Pregabalin",
      dose: "10 mg",
      price_EGP: 17.49
    },
    {
      id: 222,
      specialty: "Oncologist",
      brand_name: "Lasix 222",
      generic_name: "Furosemide",
      dose: "20 mg",
      price_EGP: 133.53
    },
    {
      id: 223,
      specialty: "Pediatrician",
      brand_name: "Claritin 223",
      generic_name: "Loratadine",
      dose: "50 mg",
      price_EGP: 133.76
    },
    {
      id: 224,
      specialty: "Hematologist",
      brand_name: "Lipitor 224",
      generic_name: "Atorvastatin",
      dose: "20 mg",
      price_EGP: 156.32
    },
    {
      id: 225,
      specialty: "Allergist",
      brand_name: "Cialis 225",
      generic_name: "Tadalafil",
      dose: "20 mg",
      price_EGP: 183.05
    },
    {
      id: 226,
      specialty: "Nephrologist",
      brand_name: "Lipitor 226",
      generic_name: "Atorvastatin",
      dose: "50 mg",
      price_EGP: 139.74
    },
    {
      id: 227,
      specialty: "Psychiatrist",
      brand_name: "Voltaren 227",
      generic_name: "Diclofenac",
      dose: "50 mg",
      price_EGP: 61.04
    },
    {
      id: 228,
      specialty: "General Practitioner",
      brand_name: "Methotrexate 228",
      generic_name: "Methotrexate",
      dose: "5 mg",
      price_EGP: 62.38
    },
    {
      id: 229,
      specialty: "Urologist",
      brand_name: "Glucophage 229",
      generic_name: "Metformin",
      dose: "100 mg",
      price_EGP: 112.34
    },
    {
      id: 230,
      specialty: "Gynecologist",
      brand_name: "Ventolin 230",
      generic_name: "Salbutamol",
      dose: "20 mg",
      price_EGP: 52.45
    },
    {
      id: 231,
      specialty: "Gynecologist",
      brand_name: "Lipitor 231",
      generic_name: "Atorvastatin",
      dose: "5 mg",
      price_EGP: 5.33
    },
    {
      id: 232,
      specialty: "Gynecologist",
      brand_name: "Voltaren 232",
      generic_name: "Diclofenac",
      dose: "50 mg",
      price_EGP: 121.97
    },
    {
      id: 233,
      specialty: "Endocrinologist",
      brand_name: "Claritin 233",
      generic_name: "Loratadine",
      dose: "20 mg",
      price_EGP: 65.98
    },
    {
      id: 234,
      specialty: "Gastroenterologist",
      brand_name: "Ventolin 234",
      generic_name: "Salbutamol",
      dose: "100 mg",
      price_EGP: 40.71
    },
    {
      id: 235,
      specialty: "Urologist",
      brand_name: "Nexium 235",
      generic_name: "Esomeprazole",
      dose: "20 mg",
      price_EGP: 47.46
    },
    {
      id: 236,
      specialty: "Ophthalmologist",
      brand_name: "Herceptin 236",
      generic_name: "Trastuzumab",
      dose: "10 mg",
      price_EGP: 14.83
    },
    {
      id: 237,
      specialty: "ENT",
      brand_name: "Lasix 237",
      generic_name: "Furosemide",
      dose: "5 mg",
      price_EGP: 111.95
    },
    {
      id: 238,
      specialty: "Neurologist",
      brand_name: "Claritin 238",
      generic_name: "Loratadine",
      dose: "5 mg",
      price_EGP: 27.45
    },
    {
      id: 239,
      specialty: "Ophthalmologist",
      brand_name: "Methotrexate 239",
      generic_name: "Methotrexate",
      dose: "10 mg",
      price_EGP: 25.77
    },
    {
      id: 240,
      specialty: "Psychiatrist",
      brand_name: "Ventolin 240",
      generic_name: "Salbutamol",
      dose: "100 mg",
      price_EGP: 23.99
    },
    {
      id: 241,
      specialty: "Psychiatrist",
      brand_name: "Augmentin 241",
      generic_name: "Amoxicillin/Clavulanic Acid",
      dose: "100 mg",
      price_EGP: 95.5
    },
    {
      id: 242,
      specialty: "Neurologist",
      brand_name: "Cialis 242",
      generic_name: "Tadalafil",
      dose: "50 mg",
      price_EGP: 72.4
    },
    {
      id: 243,
      specialty: "ENT",
      brand_name: "Femara 243",
      generic_name: "Letrozole",
      dose: "5 mg",
      price_EGP: 70.73
    },
    {
      id: 244,
      specialty: "Ophthalmologist",
      brand_name: "Accutane 244",
      generic_name: "Isotretinoin",
      dose: "20 mg",
      price_EGP: 115.76
    },
    {
      id: 245,
      specialty: "General Practitioner",
      brand_name: "Xalatan 245",
      generic_name: "Latanoprost",
      dose: "10 mg",
      price_EGP: 80.26
    },
    {
      id: 246,
      specialty: "Orthopedic",
      brand_name: "Accutane 246",
      generic_name: "Isotretinoin",
      dose: "5 mg",
      price_EGP: 141.51
    },
    {
      id: 247,
      specialty: "Ophthalmologist",
      brand_name: "Panadol 247",
      generic_name: "Acetaminophen",
      dose: "10 mg",
      price_EGP: 93.54
    },
    {
      id: 248,
      specialty: "Endocrinologist",
      brand_name: "Claritin 248",
      generic_name: "Loratadine",
      dose: "5 mg",
      price_EGP: 84.09
    },
    {
      id: 249,
      specialty: "Endocrinologist",
      brand_name: "Lipitor 249",
      generic_name: "Atorvastatin",
      dose: "20 mg",
      price_EGP: 53.96
    },
    {
      id: 250,
      specialty: "Orthopedic",
      brand_name: "Nexium 250",
      generic_name: "Esomeprazole",
      dose: "5 mg",
      price_EGP: 112.54
    },
    {
      id: 251,
      specialty: "Dermatologist",
      brand_name: "Xalatan 251",
      generic_name: "Latanoprost",
      dose: "20 mg",
      price_EGP: 74.74
    },
    {
      id: 252,
      specialty: "Psychiatrist",
      brand_name: "Augmentin 252",
      generic_name: "Amoxicillin/Clavulanic Acid",
      dose: "50 mg",
      price_EGP: 156.61
    },
    {
      id: 253,
      specialty: "Oncologist",
      brand_name: "Methotrexate 253",
      generic_name: "Methotrexate",
      dose: "50 mg",
      price_EGP: 46.15
    },
    {
      id: 254,
      specialty: "Neurologist",
      brand_name: "Cialis 254",
      generic_name: "Tadalafil",
      dose: "20 mg",
      price_EGP: 182.48
    },
    {
      id: 255,
      specialty: "Dermatologist",
      brand_name: "Cialis 255",
      generic_name: "Tadalafil",
      dose: "50 mg",
      price_EGP: 120.19
    },
    {
      id: 256,
      specialty: "Oncologist",
      brand_name: "Accutane 256",
      generic_name: "Isotretinoin",
      dose: "5 mg",
      price_EGP: 146.59
    },
    {
      id: 257,
      specialty: "Rheumatologist",
      brand_name: "Augmentin 257",
      generic_name: "Amoxicillin/Clavulanic Acid",
      dose: "20 mg",
      price_EGP: 13.75
    },
    {
      id: 258,
      specialty: "Gastroenterologist",
      brand_name: "Coumadin 258",
      generic_name: "Warfarin",
      dose: "10 mg",
      price_EGP: 100.6
    },
    {
      id: 259,
      specialty: "Cardiologist",
      brand_name: "Voltaren 259",
      generic_name: "Diclofenac",
      dose: "100 mg",
      price_EGP: 183.73
    },
    {
      id: 260,
      specialty: "Oncologist",
      brand_name: "Zoloft 260",
      generic_name: "Sertraline",
      dose: "100 mg",
      price_EGP: 36.21
    },
    {
      id: 261,
      specialty: "Pediatrician",
      brand_name: "Cialis 261",
      generic_name: "Tadalafil",
      dose: "50 mg",
      price_EGP: 159.51
    },
    {
      id: 262,
      specialty: "Psychiatrist",
      brand_name: "Zoloft 262",
      generic_name: "Sertraline",
      dose: "100 mg",
      price_EGP: 57.57
    },
    {
      id: 263,
      specialty: "Hematologist",
      brand_name: "Panadol 263",
      generic_name: "Acetaminophen",
      dose: "50 mg",
      price_EGP: 37.14
    },
    {
      id: 264,
      specialty: "Allergist",
      brand_name: "Herceptin 264",
      generic_name: "Trastuzumab",
      dose: "100 mg",
      price_EGP: 50.77
    },
    {
      id: 265,
      specialty: "Hematologist",
      brand_name: "Augmentin 265",
      generic_name: "Amoxicillin/Clavulanic Acid",
      dose: "10 mg",
      price_EGP: 60.37
    },
    {
      id: 266,
      specialty: "Ophthalmologist",
      brand_name: "Sensodyne 266",
      generic_name: "Potassium Nitrate",
      dose: "50 mg",
      price_EGP: 123.54
    },
    {
      id: 267,
      specialty: "Nephrologist",
      brand_name: "Paracetamol 267",
      generic_name: "Acetaminophen",
      dose: "20 mg",
      price_EGP: 117.59
    },
    {
      id: 268,
      specialty: "Gynecologist",
      brand_name: "Voltaren 268",
      generic_name: "Diclofenac",
      dose: "20 mg",
      price_EGP: 55.37
    },
    {
      id: 269,
      specialty: "Gastroenterologist",
      brand_name: "Sensodyne 269",
      generic_name: "Potassium Nitrate",
      dose: "20 mg",
      price_EGP: 97.15
    },
    {
      id: 270,
      specialty: "Pulmonologist",
      brand_name: "Nexium 270",
      generic_name: "Esomeprazole",
      dose: "100 mg",
      price_EGP: 33.73
    },
    {
      id: 271,
      specialty: "Oncologist",
      brand_name: "Lasix 271",
      generic_name: "Furosemide",
      dose: "10 mg",
      price_EGP: 166.08
    },
    {
      id: 272,
      specialty: "Dermatologist",
      brand_name: "Accutane 272",
      generic_name: "Isotretinoin",
      dose: "50 mg",
      price_EGP: 26.22
    },
    {
      id: 273,
      specialty: "Pediatrician",
      brand_name: "Herceptin 273",
      generic_name: "Trastuzumab",
      dose: "10 mg",
      price_EGP: 24.77
    },
    {
      id: 274,
      specialty: "Oncologist",
      brand_name: "Ventolin 274",
      generic_name: "Salbutamol",
      dose: "10 mg",
      price_EGP: 8.34
    },
    {
      id: 275,
      specialty: "Dermatologist",
      brand_name: "Nexium 275",
      generic_name: "Esomeprazole",
      dose: "20 mg",
      price_EGP: 16.04
    },
    {
      id: 276,
      specialty: "Neurologist",
      brand_name: "Coumadin 276",
      generic_name: "Warfarin",
      dose: "5 mg",
      price_EGP: 32.19
    },
    {
      id: 277,
      specialty: "ENT",
      brand_name: "Paracetamol 277",
      generic_name: "Acetaminophen",
      dose: "10 mg",
      price_EGP: 12.24
    },
    {
      id: 278,
      specialty: "Orthopedic",
      brand_name: "Cialis 278",
      generic_name: "Tadalafil",
      dose: "5 mg",
      price_EGP: 131.94
    },
    {
      id: 279,
      specialty: "Psychiatrist",
      brand_name: "Sensodyne 279",
      generic_name: "Potassium Nitrate",
      dose: "5 mg",
      price_EGP: 89.32
    },
    {
      id: 280,
      specialty: "Gastroenterologist",
      brand_name: "Accutane 280",
      generic_name: "Isotretinoin",
      dose: "100 mg",
      price_EGP: 198.69
    },
    {
      id: 281,
      specialty: "Urologist",
      brand_name: "Femara 281",
      generic_name: "Letrozole",
      dose: "100 mg",
      price_EGP: 140.53
    },
    {
      id: 282,
      specialty: "Nephrologist",
      brand_name: "Methotrexate 282",
      generic_name: "Methotrexate",
      dose: "10 mg",
      price_EGP: 52.73
    },
    {
      id: 283,
      specialty: "General Practitioner",
      brand_name: "Claritin 283",
      generic_name: "Loratadine",
      dose: "50 mg",
      price_EGP: 68.95
    },
    {
      id: 284,
      specialty: "Endocrinologist",
      brand_name: "Sensodyne 284",
      generic_name: "Potassium Nitrate",
      dose: "5 mg",
      price_EGP: 51.19
    },
    {
      id: 285,
      specialty: "Psychiatrist",
      brand_name: "Augmentin 285",
      generic_name: "Amoxicillin/Clavulanic Acid",
      dose: "20 mg",
      price_EGP: 100.84
    },
    {
      id: 286,
      specialty: "Allergist",
      brand_name: "Lyrica 286",
      generic_name: "Pregabalin",
      dose: "10 mg",
      price_EGP: 122.06
    },
    {
      id: 287,
      specialty: "Cardiologist",
      brand_name: "Cialis 287",
      generic_name: "Tadalafil",
      dose: "5 mg",
      price_EGP: 46.66
    },
    {
      id: 288,
      specialty: "Nephrologist",
      brand_name: "Glucophage 288",
      generic_name: "Metformin",
      dose: "20 mg",
      price_EGP: 142.27
    },
    {
      id: 289,
      specialty: "Pulmonologist",
      brand_name: "Panadol 289",
      generic_name: "Acetaminophen",
      dose: "10 mg",
      price_EGP: 76.88
    },
    {
      id: 290,
      specialty: "Urologist",
      brand_name: "Accutane 290",
      generic_name: "Isotretinoin",
      dose: "10 mg",
      price_EGP: 25.75
    },
    {
      id: 291,
      specialty: "Ophthalmologist",
      brand_name: "Nexium 291",
      generic_name: "Esomeprazole",
      dose: "50 mg",
      price_EGP: 138.42
    },
    {
      id: 292,
      specialty: "Nephrologist",
      brand_name: "Coumadin 292",
      generic_name: "Warfarin",
      dose: "50 mg",
      price_EGP: 172.52
    },
    {
      id: 293,
      specialty: "Dermatologist",
      brand_name: "Sensodyne 293",
      generic_name: "Potassium Nitrate",
      dose: "50 mg",
      price_EGP: 91.6
    },
    {
      id: 294,
      specialty: "Cardiologist",
      brand_name: "Panadol 294",
      generic_name: "Acetaminophen",
      dose: "100 mg",
      price_EGP: 191.22
    },
    {
      id: 295,
      specialty: "General Practitioner",
      brand_name: "Lyrica 295",
      generic_name: "Pregabalin",
      dose: "20 mg",
      price_EGP: 19.98
    },
    {
      id: 296,
      specialty: "Orthopedic",
      brand_name: "Xalatan 296",
      generic_name: "Latanoprost",
      dose: "50 mg",
      price_EGP: 68.82
    },
    {
      id: 297,
      specialty: "Cardiologist",
      brand_name: "Glucophage 297",
      generic_name: "Metformin",
      dose: "20 mg",
      price_EGP: 8.93
    },
    {
      id: 298,
      specialty: "Psychiatrist",
      brand_name: "Methotrexate 298",
      generic_name: "Methotrexate",
      dose: "5 mg",
      price_EGP: 61.25
    },
    {
      id: 299,
      specialty: "Cardiologist",
      brand_name: "Xalatan 299",
      generic_name: "Latanoprost",
      dose: "5 mg",
      price_EGP: 182.45
    },
    {
      id: 300,
      specialty: "Dermatologist",
      brand_name: "Sensodyne 300",
      generic_name: "Potassium Nitrate",
      dose: "10 mg",
      price_EGP: 35.01
    },
    {
      id: 301,
      specialty: "Cardiologist",
      brand_name: "Augmentin 301",
      generic_name: "Amoxicillin/Clavulanic Acid",
      dose: "20 mg",
      price_EGP: 193.58
    },
    {
      id: 302,
      specialty: "Orthopedic",
      brand_name: "Augmentin 302",
      generic_name: "Amoxicillin/Clavulanic Acid",
      dose: "20 mg",
      price_EGP: 50.18
    },
    {
      id: 303,
      specialty: "Allergist",
      brand_name: "Accutane 303",
      generic_name: "Isotretinoin",
      dose: "10 mg",
      price_EGP: 60.61
    },
    {
      id: 304,
      specialty: "Neurologist",
      brand_name: "Voltaren 304",
      generic_name: "Diclofenac",
      dose: "5 mg",
      price_EGP: 188.1
    },
    {
      id: 305,
      specialty: "Hematologist",
      brand_name: "Nexium 305",
      generic_name: "Esomeprazole",
      dose: "20 mg",
      price_EGP: 191.74
    },
    {
      id: 306,
      specialty: "Rheumatologist",
      brand_name: "Voltaren 306",
      generic_name: "Diclofenac",
      dose: "5 mg",
      price_EGP: 101.76
    },
    {
      id: 307,
      specialty: "Urologist",
      brand_name: "Herceptin 307",
      generic_name: "Trastuzumab",
      dose: "50 mg",
      price_EGP: 178.67
    },
    {
      id: 308,
      specialty: "General Practitioner",
      brand_name: "Voltaren 308",
      generic_name: "Diclofenac",
      dose: "10 mg",
      price_EGP: 157.77
    },
    {
      id: 309,
      specialty: "ENT",
      brand_name: "Nexium 309",
      generic_name: "Esomeprazole",
      dose: "50 mg",
      price_EGP: 35.24
    },
    {
      id: 310,
      specialty: "Endocrinologist",
      brand_name: "Nexium 310",
      generic_name: "Esomeprazole",
      dose: "10 mg",
      price_EGP: 7.58
    },
    {
      id: 311,
      specialty: "Rheumatologist",
      brand_name: "Lyrica 311",
      generic_name: "Pregabalin",
      dose: "20 mg",
      price_EGP: 193.58
    },
    {
      id: 312,
      specialty: "Dermatologist",
      brand_name: "Femara 312",
      generic_name: "Letrozole",
      dose: "100 mg",
      price_EGP: 16.16
    },
    {
      id: 313,
      specialty: "Cardiologist",
      brand_name: "Cialis 313",
      generic_name: "Tadalafil",
      dose: "10 mg",
      price_EGP: 89.78
    },
    {
      id: 314,
      specialty: "Hematologist",
      brand_name: "Claritin 314",
      generic_name: "Loratadine",
      dose: "20 mg",
      price_EGP: 197.64
    },
    {
      id: 315,
      specialty: "Hematologist",
      brand_name: "Coumadin 315",
      generic_name: "Warfarin",
      dose: "20 mg",
      price_EGP: 31.18
    },
    {
      id: 316,
      specialty: "Dermatologist",
      brand_name: "Ventolin 316",
      generic_name: "Salbutamol",
      dose: "10 mg",
      price_EGP: 116.89
    },
    {
      id: 317,
      specialty: "Gastroenterologist",
      brand_name: "Lipitor 317",
      generic_name: "Atorvastatin",
      dose: "50 mg",
      price_EGP: 105.91
    },
    {
      id: 318,
      specialty: "Allergist",
      brand_name: "Augmentin 318",
      generic_name: "Amoxicillin/Clavulanic Acid",
      dose: "20 mg",
      price_EGP: 92.17
    },
    {
      id: 319,
      specialty: "Endocrinologist",
      brand_name: "Ventolin 319",
      generic_name: "Salbutamol",
      dose: "5 mg",
      price_EGP: 184.2
    },
    {
      id: 320,
      specialty: "Rheumatologist",
      brand_name: "Herceptin 320",
      generic_name: "Trastuzumab",
      dose: "100 mg",
      price_EGP: 150.96
    },
    {
      id: 321,
      specialty: "Pulmonologist",
      brand_name: "Lyrica 321",
      generic_name: "Pregabalin",
      dose: "100 mg",
      price_EGP: 169.93
    },
    {
      id: 322,
      specialty: "Endocrinologist",
      brand_name: "Lasix 322",
      generic_name: "Furosemide",
      dose: "50 mg",
      price_EGP: 27.3
    },
    {
      id: 323,
      specialty: "Gastroenterologist",
      brand_name: "Augmentin 323",
      generic_name: "Amoxicillin/Clavulanic Acid",
      dose: "10 mg",
      price_EGP: 72.05
    },
    {
      id: 324,
      specialty: "Rheumatologist",
      brand_name: "Accutane 324",
      generic_name: "Isotretinoin",
      dose: "5 mg",
      price_EGP: 150.54
    },
    {
      id: 325,
      specialty: "Orthopedic",
      brand_name: "Lipitor 325",
      generic_name: "Atorvastatin",
      dose: "5 mg",
      price_EGP: 181.91
    },
    {
      id: 326,
      specialty: "Gastroenterologist",
      brand_name: "Nexium 326",
      generic_name: "Esomeprazole",
      dose: "10 mg",
      price_EGP: 75.6
    },
    {
      id: 327,
      specialty: "Gynecologist",
      brand_name: "Lasix 327",
      generic_name: "Furosemide",
      dose: "100 mg",
      price_EGP: 22.62
    },
    {
      id: 328,
      specialty: "Hematologist",
      brand_name: "Ventolin 328",
      generic_name: "Salbutamol",
      dose: "50 mg",
      price_EGP: 156.77
    },
    {
      id: 329,
      specialty: "Allergist",
      brand_name: "Panadol 329",
      generic_name: "Acetaminophen",
      dose: "10 mg",
      price_EGP: 186.11
    },
    {
      id: 330,
      specialty: "Gastroenterologist",
      brand_name: "Methotrexate 330",
      generic_name: "Methotrexate",
      dose: "5 mg",
      price_EGP: 160.34
    },
    {
      id: 331,
      specialty: "Dentist",
      brand_name: "Coumadin 331",
      generic_name: "Warfarin",
      dose: "20 mg",
      price_EGP: 119.39
    },
    {
      id: 332,
      specialty: "Dentist",
      brand_name: "Claritin 332",
      generic_name: "Loratadine",
      dose: "100 mg",
      price_EGP: 76.21
    },
    {
      id: 333,
      specialty: "Gynecologist",
      brand_name: "Lyrica 333",
      generic_name: "Pregabalin",
      dose: "5 mg",
      price_EGP: 71.23
    },
    {
      id: 334,
      specialty: "Nephrologist",
      brand_name: "Ventolin 334",
      generic_name: "Salbutamol",
      dose: "10 mg",
      price_EGP: 113.84
    },
    {
      id: 335,
      specialty: "Pediatrician",
      brand_name: "Lipitor 335",
      generic_name: "Atorvastatin",
      dose: "100 mg",
      price_EGP: 109.39
    },
    {
      id: 336,
      specialty: "General Practitioner",
      brand_name: "Zoloft 336",
      generic_name: "Sertraline",
      dose: "5 mg",
      price_EGP: 182.93
    },
    {
      id: 337,
      specialty: "Cardiologist",
      brand_name: "Augmentin 337",
      generic_name: "Amoxicillin/Clavulanic Acid",
      dose: "10 mg",
      price_EGP: 116.12
    },
    {
      id: 338,
      specialty: "Dermatologist",
      brand_name: "Herceptin 338",
      generic_name: "Trastuzumab",
      dose: "20 mg",
      price_EGP: 144.71
    },
    {
      id: 339,
      specialty: "Endocrinologist",
      brand_name: "Claritin 339",
      generic_name: "Loratadine",
      dose: "20 mg",
      price_EGP: 85.21
    },
    {
      id: 340,
      specialty: "Cardiologist",
      brand_name: "Zoloft 340",
      generic_name: "Sertraline",
      dose: "50 mg",
      price_EGP: 97.69
    },
    {
      id: 341,
      specialty: "Gynecologist",
      brand_name: "Herceptin 341",
      generic_name: "Trastuzumab",
      dose: "100 mg",
      price_EGP: 186.47
    },
    {
      id: 342,
      specialty: "General Practitioner",
      brand_name: "Panadol 342",
      generic_name: "Acetaminophen",
      dose: "50 mg",
      price_EGP: 98.83
    },
    {
      id: 343,
      specialty: "ENT",
      brand_name: "Herceptin 343",
      generic_name: "Trastuzumab",
      dose: "5 mg",
      price_EGP: 40.32
    },
    {
      id: 344,
      specialty: "Endocrinologist",
      brand_name: "Voltaren 344",
      generic_name: "Diclofenac",
      dose: "5 mg",
      price_EGP: 28.33
    },
    {
      id: 345,
      specialty: "Endocrinologist",
      brand_name: "Lasix 345",
      generic_name: "Furosemide",
      dose: "100 mg",
      price_EGP: 100.02
    },
    {
      id: 346,
      specialty: "Urologist",
      brand_name: "Panadol 346",
      generic_name: "Acetaminophen",
      dose: "20 mg",
      price_EGP: 69.83
    },
    {
      id: 347,
      specialty: "Pediatrician",
      brand_name: "Xalatan 347",
      generic_name: "Latanoprost",
      dose: "50 mg",
      price_EGP: 22.07
    },
    {
      id: 348,
      specialty: "Neurologist",
      brand_name: "Glucophage 348",
      generic_name: "Metformin",
      dose: "100 mg",
      price_EGP: 74.35
    },
    {
      id: 349,
      specialty: "ENT",
      brand_name: "Xalatan 349",
      generic_name: "Latanoprost",
      dose: "100 mg",
      price_EGP: 156.25
    },
    {
      id: 350,
      specialty: "Psychiatrist",
      brand_name: "Lyrica 350",
      generic_name: "Pregabalin",
      dose: "5 mg",
      price_EGP: 183.06
    },
    {
      id: 351,
      specialty: "General Practitioner",
      brand_name: "Zoloft 351",
      generic_name: "Sertraline",
      dose: "50 mg",
      price_EGP: 96.51
    },
    {
      id: 352,
      specialty: "Endocrinologist",
      brand_name: "Cialis 352",
      generic_name: "Tadalafil",
      dose: "5 mg",
      price_EGP: 65.79
    },
    {
      id: 353,
      specialty: "Orthopedic",
      brand_name: "Xalatan 353",
      generic_name: "Latanoprost",
      dose: "10 mg",
      price_EGP: 183.0
    },
    {
      id: 354,
      specialty: "Gastroenterologist",
      brand_name: "Lasix 354",
      generic_name: "Furosemide",
      dose: "5 mg",
      price_EGP: 167.76
    },
    {
      id: 355,
      specialty: "Gynecologist",
      brand_name: "Lyrica 355",
      generic_name: "Pregabalin",
      dose: "20 mg",
      price_EGP: 20.9
    },
    {
      id: 356,
      specialty: "Psychiatrist",
      brand_name: "Accutane 356",
      generic_name: "Isotretinoin",
      dose: "5 mg",
      price_EGP: 130.25
    },
    {
      id: 357,
      specialty: "Dermatologist",
      brand_name: "Methotrexate 357",
      generic_name: "Methotrexate",
      dose: "20 mg",
      price_EGP: 162.11
    },
    {
      id: 358,
      specialty: "Pediatrician",
      brand_name: "Herceptin 358",
      generic_name: "Trastuzumab",
      dose: "100 mg",
      price_EGP: 52.12
    },
    {
      id: 359,
      specialty: "Hematologist",
      brand_name: "Paracetamol 359",
      generic_name: "Acetaminophen",
      dose: "20 mg",
      price_EGP: 181.52
    },
    {
      id: 360,
      specialty: "Pulmonologist",
      brand_name: "Cialis 360",
      generic_name: "Tadalafil",
      dose: "5 mg",
      price_EGP: 138.62
    },
    {
      id: 361,
      specialty: "Cardiologist",
      brand_name: "Lasix 361",
      generic_name: "Furosemide",
      dose: "50 mg",
      price_EGP: 113.89
    },
    {
      id: 362,
      specialty: "Pulmonologist",
      brand_name: "Glucophage 362",
      generic_name: "Metformin",
      dose: "10 mg",
      price_EGP: 87.7
    },
    {
      id: 363,
      specialty: "Neurologist",
      brand_name: "Nexium 363",
      generic_name: "Esomeprazole",
      dose: "20 mg",
      price_EGP: 8.05
    },
    {
      id: 364,
      specialty: "Endocrinologist",
      brand_name: "Augmentin 364",
      generic_name: "Amoxicillin/Clavulanic Acid",
      dose: "50 mg",
      price_EGP: 187.11
    },
    {
      id: 365,
      specialty: "Nephrologist",
      brand_name: "Lyrica 365",
      generic_name: "Pregabalin",
      dose: "5 mg",
      price_EGP: 199.96
    },
    {
      id: 366,
      specialty: "Oncologist",
      brand_name: "Sensodyne 366",
      generic_name: "Potassium Nitrate",
      dose: "10 mg",
      price_EGP: 111.35
    },
    {
      id: 367,
      specialty: "Oncologist",
      brand_name: "Glucophage 367",
      generic_name: "Metformin",
      dose: "5 mg",
      price_EGP: 138.42
    },
    {
      id: 368,
      specialty: "Hematologist",
      brand_name: "Ventolin 368",
      generic_name: "Salbutamol",
      dose: "20 mg",
      price_EGP: 54.03
    },
    {
      id: 369,
      specialty: "Hematologist",
      brand_name: "Augmentin 369",
      generic_name: "Amoxicillin/Clavulanic Acid",
      dose: "10 mg",
      price_EGP: 140.22
    },
    {
      id: 370,
      specialty: "Pediatrician",
      brand_name: "Sensodyne 370",
      generic_name: "Potassium Nitrate",
      dose: "5 mg",
      price_EGP: 183.93
    },
    {
      id: 371,
      specialty: "Neurologist",
      brand_name: "Herceptin 371",
      generic_name: "Trastuzumab",
      dose: "5 mg",
      price_EGP: 128.56
    },
    {
      id: 372,
      specialty: "Hematologist",
      brand_name: "Xalatan 372",
      generic_name: "Latanoprost",
      dose: "50 mg",
      price_EGP: 61.96
    },
    {
      id: 373,
      specialty: "Gastroenterologist",
      brand_name: "Cialis 373",
      generic_name: "Tadalafil",
      dose: "10 mg",
      price_EGP: 34.84
    },
    {
      id: 374,
      specialty: "ENT",
      brand_name: "Xalatan 374",
      generic_name: "Latanoprost",
      dose: "50 mg",
      price_EGP: 75.15
    },
    {
      id: 375,
      specialty: "ENT",
      brand_name: "Sensodyne 375",
      generic_name: "Potassium Nitrate",
      dose: "5 mg",
      price_EGP: 108.89
    },
    {
      id: 376,
      specialty: "Rheumatologist",
      brand_name: "Xalatan 376",
      generic_name: "Latanoprost",
      dose: "10 mg",
      price_EGP: 52.7
    },
    {
      id: 377,
      specialty: "Dentist",
      brand_name: "Paracetamol 377",
      generic_name: "Acetaminophen",
      dose: "100 mg",
      price_EGP: 92.08
    },
    {
      id: 378,
      specialty: "Hematologist",
      brand_name: "Accutane 378",
      generic_name: "Isotretinoin",
      dose: "10 mg",
      price_EGP: 177.69
    },
    {
      id: 379,
      specialty: "Urologist",
      brand_name: "Ventolin 379",
      generic_name: "Salbutamol",
      dose: "50 mg",
      price_EGP: 68.08
    },
    {
      id: 380,
      specialty: "Ophthalmologist",
      brand_name: "Zoloft 380",
      generic_name: "Sertraline",
      dose: "5 mg",
      price_EGP: 152.32
    },
    {
      id: 381,
      specialty: "Neurologist",
      brand_name: "Lyrica 381",
      generic_name: "Pregabalin",
      dose: "20 mg",
      price_EGP: 44.35
    },
    {
      id: 382,
      specialty: "Gastroenterologist",
      brand_name: "Cialis 382",
      generic_name: "Tadalafil",
      dose: "20 mg",
      price_EGP: 42.01
    },
    {
      id: 383,
      specialty: "Ophthalmologist",
      brand_name: "Sensodyne 383",
      generic_name: "Potassium Nitrate",
      dose: "10 mg",
      price_EGP: 74.53
    },
    {
      id: 384,
      specialty: "Gynecologist",
      brand_name: "Methotrexate 384",
      generic_name: "Methotrexate",
      dose: "10 mg",
      price_EGP: 55.46
    },
    {
      id: 385,
      specialty: "Allergist",
      brand_name: "Femara 385",
      generic_name: "Letrozole",
      dose: "20 mg",
      price_EGP: 154.01
    },
    {
      id: 386,
      specialty: "Oncologist",
      brand_name: "Voltaren 386",
      generic_name: "Diclofenac",
      dose: "100 mg",
      price_EGP: 185.17
    },
    {
      id: 387,
      specialty: "Dentist",
      brand_name: "Lyrica 387",
      generic_name: "Pregabalin",
      dose: "10 mg",
      price_EGP: 128.2
    },
    {
      id: 388,
      specialty: "Pediatrician",
      brand_name: "Coumadin 388",
      generic_name: "Warfarin",
      dose: "50 mg",
      price_EGP: 74.81
    },
    {
      id: 389,
      specialty: "Gynecologist",
      brand_name: "Xalatan 389",
      generic_name: "Latanoprost",
      dose: "5 mg",
      price_EGP: 143.05
    },
    {
      id: 390,
      specialty: "Hematologist",
      brand_name: "Xalatan 390",
      generic_name: "Latanoprost",
      dose: "20 mg",
      price_EGP: 38.71
    },
    {
      id: 391,
      specialty: "Oncologist",
      brand_name: "Sensodyne 391",
      generic_name: "Potassium Nitrate",
      dose: "20 mg",
      price_EGP: 131.51
    },
    {
      id: 392,
      specialty: "Hematologist",
      brand_name: "Sensodyne 392",
      generic_name: "Potassium Nitrate",
      dose: "100 mg",
      price_EGP: 61.47
    },
    {
      id: 393,
      specialty: "Rheumatologist",
      brand_name: "Coumadin 393",
      generic_name: "Warfarin",
      dose: "5 mg",
      price_EGP: 132.24
    },
    {
      id: 394,
      specialty: "Dentist",
      brand_name: "Methotrexate 394",
      generic_name: "Methotrexate",
      dose: "10 mg",
      price_EGP: 109.98
    },
    {
      id: 395,
      specialty: "Rheumatologist",
      brand_name: "Cialis 395",
      generic_name: "Tadalafil",
      dose: "10 mg",
      price_EGP: 163.88
    },
    {
      id: 396,
      specialty: "Pulmonologist",
      brand_name: "Lipitor 396",
      generic_name: "Atorvastatin",
      dose: "100 mg",
      price_EGP: 162.36
    },
    {
      id: 397,
      specialty: "Oncologist",
      brand_name: "Voltaren 397",
      generic_name: "Diclofenac",
      dose: "10 mg",
      price_EGP: 105.6
    },
    {
      id: 398,
      specialty: "Psychiatrist",
      brand_name: "Xalatan 398",
      generic_name: "Latanoprost",
      dose: "10 mg",
      price_EGP: 34.32
    },
    {
      id: 399,
      specialty: "Allergist",
      brand_name: "Panadol 399",
      generic_name: "Acetaminophen",
      dose: "20 mg",
      price_EGP: 20.65
    },
    {
      id: 400,
      specialty: "Endocrinologist",
      brand_name: "Coumadin 400",
      generic_name: "Warfarin",
      dose: "100 mg",
      price_EGP: 187.3
    },
    {
      id: 401,
      specialty: "Orthopedic",
      brand_name: "Glucophage 401",
      generic_name: "Metformin",
      dose: "10 mg",
      price_EGP: 197.16
    },
    {
      id: 402,
      specialty: "Allergist",
      brand_name: "Accutane 402",
      generic_name: "Isotretinoin",
      dose: "50 mg",
      price_EGP: 133.53
    },
    {
      id: 403,
      specialty: "Gynecologist",
      brand_name: "Cialis 403",
      generic_name: "Tadalafil",
      dose: "100 mg",
      price_EGP: 97.48
    },
    {
      id: 404,
      specialty: "Rheumatologist",
      brand_name: "Paracetamol 404",
      generic_name: "Acetaminophen",
      dose: "10 mg",
      price_EGP: 18.03
    },
    {
      id: 405,
      specialty: "Pediatrician",
      brand_name: "Zoloft 405",
      generic_name: "Sertraline",
      dose: "5 mg",
      price_EGP: 123.52
    },
    {
      id: 406,
      specialty: "Orthopedic",
      brand_name: "Nexium 406",
      generic_name: "Esomeprazole",
      dose: "20 mg",
      price_EGP: 62.61
    },
    {
      id: 407,
      specialty: "Nephrologist",
      brand_name: "Accutane 407",
      generic_name: "Isotretinoin",
      dose: "10 mg",
      price_EGP: 63.17
    },
    {
      id: 408,
      specialty: "Oncologist",
      brand_name: "Glucophage 408",
      generic_name: "Metformin",
      dose: "20 mg",
      price_EGP: 61.88
    },
    {
      id: 409,
      specialty: "Ophthalmologist",
      brand_name: "Claritin 409",
      generic_name: "Loratadine",
      dose: "10 mg",
      price_EGP: 149.14
    },
    {
      id: 410,
      specialty: "Allergist",
      brand_name: "Lyrica 410",
      generic_name: "Pregabalin",
      dose: "20 mg",
      price_EGP: 134.27
    },
    {
      id: 411,
      specialty: "Gynecologist",
      brand_name: "Lipitor 411",
      generic_name: "Atorvastatin",
      dose: "20 mg",
      price_EGP: 194.77
    },
    {
      id: 412,
      specialty: "Pulmonologist",
      brand_name: "Methotrexate 412",
      generic_name: "Methotrexate",
      dose: "20 mg",
      price_EGP: 88.36
    },
    {
      id: 413,
      specialty: "ENT",
      brand_name: "Paracetamol 413",
      generic_name: "Acetaminophen",
      dose: "10 mg",
      price_EGP: 18.44
    },
    {
      id: 414,
      specialty: "Dermatologist",
      brand_name: "Voltaren 414",
      generic_name: "Diclofenac",
      dose: "100 mg",
      price_EGP: 85.27
    },
    {
      id: 415,
      specialty: "Neurologist",
      brand_name: "Nexium 415",
      generic_name: "Esomeprazole",
      dose: "5 mg",
      price_EGP: 124.09
    },
    {
      id: 416,
      specialty: "Oncologist",
      brand_name: "Voltaren 416",
      generic_name: "Diclofenac",
      dose: "50 mg",
      price_EGP: 141.09
    },
    {
      id: 417,
      specialty: "Urologist",
      brand_name: "Ventolin 417",
      generic_name: "Salbutamol",
      dose: "50 mg",
      price_EGP: 21.87
    },
    {
      id: 418,
      specialty: "Dentist",
      brand_name: "Methotrexate 418",
      generic_name: "Methotrexate",
      dose: "50 mg",
      price_EGP: 107.4
    },
    {
      id: 419,
      specialty: "Ophthalmologist",
      brand_name: "Nexium 419",
      generic_name: "Esomeprazole",
      dose: "100 mg",
      price_EGP: 79.76
    },
    {
      id: 420,
      specialty: "Oncologist",
      brand_name: "Zoloft 420",
      generic_name: "Sertraline",
      dose: "100 mg",
      price_EGP: 148.93
    },
    {
      id: 421,
      specialty: "General Practitioner",
      brand_name: "Sensodyne 421",
      generic_name: "Potassium Nitrate",
      dose: "20 mg",
      price_EGP: 114.61
    },
    {
      id: 422,
      specialty: "Gynecologist",
      brand_name: "Lyrica 422",
      generic_name: "Pregabalin",
      dose: "100 mg",
      price_EGP: 28.34
    },
    {
      id: 423,
      specialty: "Allergist",
      brand_name: "Cialis 423",
      generic_name: "Tadalafil",
      dose: "100 mg",
      price_EGP: 110.03
    },
    {
      id: 424,
      specialty: "Pulmonologist",
      brand_name: "Herceptin 424",
      generic_name: "Trastuzumab",
      dose: "20 mg",
      price_EGP: 94.23
    },
    {
      id: 425,
      specialty: "Allergist",
      brand_name: "Lyrica 425",
      generic_name: "Pregabalin",
      dose: "20 mg",
      price_EGP: 163.24
    },
    {
      id: 426,
      specialty: "Nephrologist",
      brand_name: "Voltaren 426",
      generic_name: "Diclofenac",
      dose: "100 mg",
      price_EGP: 32.09
    },
    {
      id: 427,
      specialty: "Hematologist",
      brand_name: "Ventolin 427",
      generic_name: "Salbutamol",
      dose: "50 mg",
      price_EGP: 23.63
    },
    {
      id: 428,
      specialty: "Endocrinologist",
      brand_name: "Panadol 428",
      generic_name: "Acetaminophen",
      dose: "10 mg",
      price_EGP: 51.03
    },
    {
      id: 429,
      specialty: "Rheumatologist",
      brand_name: "Augmentin 429",
      generic_name: "Amoxicillin/Clavulanic Acid",
      dose: "20 mg",
      price_EGP: 168.4
    },
    {
      id: 430,
      specialty: "Urologist",
      brand_name: "Nexium 430",
      generic_name: "Esomeprazole",
      dose: "50 mg",
      price_EGP: 94.58
    },
    {
      id: 431,
      specialty: "Allergist",
      brand_name: "Lyrica 431",
      generic_name: "Pregabalin",
      dose: "10 mg",
      price_EGP: 192.47
    },
    {
      id: 432,
      specialty: "Allergist",
      brand_name: "Sensodyne 432",
      generic_name: "Potassium Nitrate",
      dose: "100 mg",
      price_EGP: 70.47
    },
    {
      id: 433,
      specialty: "Ophthalmologist",
      brand_name: "Herceptin 433",
      generic_name: "Trastuzumab",
      dose: "50 mg",
      price_EGP: 81.56
    },
    {
      id: 434,
      specialty: "ENT",
      brand_name: "Augmentin 434",
      generic_name: "Amoxicillin/Clavulanic Acid",
      dose: "100 mg",
      price_EGP: 45.99
    },
    {
      id: 435,
      specialty: "Hematologist",
      brand_name: "Lyrica 435",
      generic_name: "Pregabalin",
      dose: "20 mg",
      price_EGP: 106.62
    },
    {
      id: 436,
      specialty: "Endocrinologist",
      brand_name: "Paracetamol 436",
      generic_name: "Acetaminophen",
      dose: "100 mg",
      price_EGP: 61.0
    },
    {
      id: 437,
      specialty: "Gynecologist",
      brand_name: "Lyrica 437",
      generic_name: "Pregabalin",
      dose: "50 mg",
      price_EGP: 15.51
    },
    {
      id: 438,
      specialty: "Nephrologist",
      brand_name: "Ventolin 438",
      generic_name: "Salbutamol",
      dose: "100 mg",
      price_EGP: 67.45
    },
    {
      id: 439,
      specialty: "Nephrologist",
      brand_name: "Ventolin 439",
      generic_name: "Salbutamol",
      dose: "5 mg",
      price_EGP: 40.21
    },
    {
      id: 440,
      specialty: "Cardiologist",
      brand_name: "Ventolin 440",
      generic_name: "Salbutamol",
      dose: "100 mg",
      price_EGP: 197.76
    },
    {
      id: 441,
      specialty: "Cardiologist",
      brand_name: "Augmentin 441",
      generic_name: "Amoxicillin/Clavulanic Acid",
      dose: "20 mg",
      price_EGP: 16.44
    },
    {
      id: 442,
      specialty: "Dermatologist",
      brand_name: "Femara 442",
      generic_name: "Letrozole",
      dose: "5 mg",
      price_EGP: 198.92
    },
    {
      id: 443,
      specialty: "Urologist",
      brand_name: "Ventolin 443",
      generic_name: "Salbutamol",
      dose: "10 mg",
      price_EGP: 150.09
    },
    {
      id: 444,
      specialty: "Cardiologist",
      brand_name: "Ventolin 444",
      generic_name: "Salbutamol",
      dose: "10 mg",
      price_EGP: 173.6
    },
    {
      id: 445,
      specialty: "General Practitioner",
      brand_name: "Ventolin 445",
      generic_name: "Salbutamol",
      dose: "100 mg",
      price_EGP: 110.0
    },
    {
      id: 446,
      specialty: "Cardiologist",
      brand_name: "Accutane 446",
      generic_name: "Isotretinoin",
      dose: "20 mg",
      price_EGP: 39.42
    },
    {
      id: 447,
      specialty: "Gastroenterologist",
      brand_name: "Augmentin 447",
      generic_name: "Amoxicillin/Clavulanic Acid",
      dose: "100 mg",
      price_EGP: 141.25
    },
    {
      id: 448,
      specialty: "Dermatologist",
      brand_name: "Lasix 448",
      generic_name: "Furosemide",
      dose: "50 mg",
      price_EGP: 44.81
    },
    {
      id: 449,
      specialty: "Ophthalmologist",
      brand_name: "Accutane 449",
      generic_name: "Isotretinoin",
      dose: "20 mg",
      price_EGP: 42.95
    },
    {
      id: 450,
      specialty: "Neurologist",
      brand_name: "Lyrica 450",
      generic_name: "Pregabalin",
      dose: "50 mg",
      price_EGP: 178.75
    },
    {
      id: 451,
      specialty: "Rheumatologist",
      brand_name: "Claritin 451",
      generic_name: "Loratadine",
      dose: "20 mg",
      price_EGP: 196.68
    },
    {
      id: 452,
      specialty: "Allergist",
      brand_name: "Cialis 452",
      generic_name: "Tadalafil",
      dose: "20 mg",
      price_EGP: 171.68
    },
    {
      id: 453,
      specialty: "Cardiologist",
      brand_name: "Zoloft 453",
      generic_name: "Sertraline",
      dose: "5 mg",
      price_EGP: 35.46
    },
    {
      id: 454,
      specialty: "Allergist",
      brand_name: "Ventolin 454",
      generic_name: "Salbutamol",
      dose: "100 mg",
      price_EGP: 180.49
    },
    {
      id: 455,
      specialty: "Ophthalmologist",
      brand_name: "Methotrexate 455",
      generic_name: "Methotrexate",
      dose: "20 mg",
      price_EGP: 192.98
    },
    {
      id: 456,
      specialty: "Psychiatrist",
      brand_name: "Nexium 456",
      generic_name: "Esomeprazole",
      dose: "50 mg",
      price_EGP: 182.78
    },
    {
      id: 457,
      specialty: "Pulmonologist",
      brand_name: "Panadol 457",
      generic_name: "Acetaminophen",
      dose: "20 mg",
      price_EGP: 67.94
    },
    {
      id: 458,
      specialty: "Orthopedic",
      brand_name: "Lipitor 458",
      generic_name: "Atorvastatin",
      dose: "20 mg",
      price_EGP: 17.57
    },
    {
      id: 459,
      specialty: "Dentist",
      brand_name: "Herceptin 459",
      generic_name: "Trastuzumab",
      dose: "20 mg",
      price_EGP: 181.22
    },
    {
      id: 460,
      specialty: "Allergist",
      brand_name: "Methotrexate 460",
      generic_name: "Methotrexate",
      dose: "100 mg",
      price_EGP: 77.1
    },
    {
      id: 461,
      specialty: "Ophthalmologist",
      brand_name: "Xalatan 461",
      generic_name: "Latanoprost",
      dose: "5 mg",
      price_EGP: 149.42
    },
    {
      id: 462,
      specialty: "Ophthalmologist",
      brand_name: "Nexium 462",
      generic_name: "Esomeprazole",
      dose: "5 mg",
      price_EGP: 138.48
    },
    {
      id: 463,
      specialty: "Pulmonologist",
      brand_name: "Sensodyne 463",
      generic_name: "Potassium Nitrate",
      dose: "5 mg",
      price_EGP: 168.92
    },
    {
      id: 464,
      specialty: "Gynecologist",
      brand_name: "Glucophage 464",
      generic_name: "Metformin",
      dose: "10 mg",
      price_EGP: 60.56
    },
    {
      id: 465,
      specialty: "Urologist",
      brand_name: "Accutane 465",
      generic_name: "Isotretinoin",
      dose: "100 mg",
      price_EGP: 69.94
    },
    {
      id: 466,
      specialty: "Nephrologist",
      brand_name: "Voltaren 466",
      generic_name: "Diclofenac",
      dose: "10 mg",
      price_EGP: 194.67
    },
    {
      id: 467,
      specialty: "Rheumatologist",
      brand_name: "Lasix 467",
      generic_name: "Furosemide",
      dose: "20 mg",
      price_EGP: 65.11
    },
    {
      id: 468,
      specialty: "Oncologist",
      brand_name: "Lasix 468",
      generic_name: "Furosemide",
      dose: "10 mg",
      price_EGP: 21.67
    },
    {
      id: 469,
      specialty: "Gynecologist",
      brand_name: "Cialis 469",
      generic_name: "Tadalafil",
      dose: "5 mg",
      price_EGP: 147.33
    },
    {
      id: 470,
      specialty: "Pediatrician",
      brand_name: "Ventolin 470",
      generic_name: "Salbutamol",
      dose: "10 mg",
      price_EGP: 170.57
    },
    {
      id: 471,
      specialty: "Ophthalmologist",
      brand_name: "Panadol 471",
      generic_name: "Acetaminophen",
      dose: "5 mg",
      price_EGP: 179.5
    },
    {
      id: 472,
      specialty: "Ophthalmologist",
      brand_name: "Sensodyne 472",
      generic_name: "Potassium Nitrate",
      dose: "100 mg",
      price_EGP: 26.17
    },
    {
      id: 473,
      specialty: "Dermatologist",
      brand_name: "Sensodyne 473",
      generic_name: "Potassium Nitrate",
      dose: "100 mg",
      price_EGP: 128.54
    },
    {
      id: 474,
      specialty: "Urologist",
      brand_name: "Panadol 474",
      generic_name: "Acetaminophen",
      dose: "5 mg",
      price_EGP: 191.64
    },
    {
      id: 475,
      specialty: "Psychiatrist",
      brand_name: "Lipitor 475",
      generic_name: "Atorvastatin",
      dose: "50 mg",
      price_EGP: 168.69
    },
    {
      id: 476,
      specialty: "Oncologist",
      brand_name: "Accutane 476",
      generic_name: "Isotretinoin",
      dose: "10 mg",
      price_EGP: 12.0
    },
    {
      id: 477,
      specialty: "General Practitioner",
      brand_name: "Nexium 477",
      generic_name: "Esomeprazole",
      dose: "100 mg",
      price_EGP: 173.55
    },
    {
      id: 478,
      specialty: "Gastroenterologist",
      brand_name: "Lyrica 478",
      generic_name: "Pregabalin",
      dose: "50 mg",
      price_EGP: 66.62
    },
    {
      id: 479,
      specialty: "General Practitioner",
      brand_name: "Lyrica 479",
      generic_name: "Pregabalin",
      dose: "20 mg",
      price_EGP: 168.67
    },
    {
      id: 480,
      specialty: "Urologist",
      brand_name: "Accutane 480",
      generic_name: "Isotretinoin",
      dose: "10 mg",
      price_EGP: 142.89
    },
    {
      id: 481,
      specialty: "Orthopedic",
      brand_name: "Lyrica 481",
      generic_name: "Pregabalin",
      dose: "20 mg",
      price_EGP: 157.56
    },
    {
      id: 482,
      specialty: "Psychiatrist",
      brand_name: "Augmentin 482",
      generic_name: "Amoxicillin/Clavulanic Acid",
      dose: "20 mg",
      price_EGP: 48.79
    },
    {
      id: 483,
      specialty: "Hematologist",
      brand_name: "Nexium 483",
      generic_name: "Esomeprazole",
      dose: "20 mg",
      price_EGP: 120.25
    },
    {
      id: 484,
      specialty: "Nephrologist",
      brand_name: "Paracetamol 484",
      generic_name: "Acetaminophen",
      dose: "50 mg",
      price_EGP: 104.65
    },
    {
      id: 485,
      specialty: "Cardiologist",
      brand_name: "Panadol 485",
      generic_name: "Acetaminophen",
      dose: "50 mg",
      price_EGP: 111.15
    },
    {
      id: 486,
      specialty: "Psychiatrist",
      brand_name: "Coumadin 486",
      generic_name: "Warfarin",
      dose: "50 mg",
      price_EGP: 151.46
    },
    {
      id: 487,
      specialty: "Dermatologist",
      brand_name: "Panadol 487",
      generic_name: "Acetaminophen",
      dose: "10 mg",
      price_EGP: 73.73
    },
    {
      id: 488,
      specialty: "Hematologist",
      brand_name: "Glucophage 488",
      generic_name: "Metformin",
      dose: "50 mg",
      price_EGP: 11.15
    },
    {
      id: 489,
      specialty: "Cardiologist",
      brand_name: "Coumadin 489",
      generic_name: "Warfarin",
      dose: "20 mg",
      price_EGP: 81.45
    },
    {
      id: 490,
      specialty: "Allergist",
      brand_name: "Lipitor 490",
      generic_name: "Atorvastatin",
      dose: "10 mg",
      price_EGP: 77.75
    },
    {
      id: 491,
      specialty: "ENT",
      brand_name: "Ventolin 491",
      generic_name: "Salbutamol",
      dose: "100 mg",
      price_EGP: 119.88
    },
    {
      id: 492,
      specialty: "ENT",
      brand_name: "Sensodyne 492",
      generic_name: "Potassium Nitrate",
      dose: "5 mg",
      price_EGP: 29.79
    },
    {
      id: 493,
      specialty: "Oncologist",
      brand_name: "Augmentin 493",
      generic_name: "Amoxicillin/Clavulanic Acid",
      dose: "100 mg",
      price_EGP: 138.72
    },
    {
      id: 494,
      specialty: "Pulmonologist",
      brand_name: "Zoloft 494",
      generic_name: "Sertraline",
      dose: "20 mg",
      price_EGP: 168.98
    },
    {
      id: 495,
      specialty: "General Practitioner",
      brand_name: "Ventolin 495",
      generic_name: "Salbutamol",
      dose: "20 mg",
      price_EGP: 36.76
    },
    {
      id: 496,
      specialty: "Endocrinologist",
      brand_name: "Accutane 496",
      generic_name: "Isotretinoin",
      dose: "10 mg",
      price_EGP: 27.5
    },
    {
      id: 497,
      specialty: "Dermatologist",
      brand_name: "Paracetamol 497",
      generic_name: "Acetaminophen",
      dose: "100 mg",
      price_EGP: 81.36
    },
    {
      id: 498,
      specialty: "Rheumatologist",
      brand_name: "Paracetamol 498",
      generic_name: "Acetaminophen",
      dose: "5 mg",
      price_EGP: 182.18
    },
    {
      id: 499,
      specialty: "Neurologist",
      brand_name: "Herceptin 499",
      generic_name: "Trastuzumab",
      dose: "20 mg",
      price_EGP: 191.22
    },
    {
      id: 500,
      specialty: "Dermatologist",
      brand_name: "Methotrexate 500",
      generic_name: "Methotrexate",
      dose: "50 mg",
      price_EGP: 66.99
    },
    {
      id: 501,
      specialty: "Cardiologist",
      brand_name: "Zoloft 501",
      generic_name: "Sertraline",
      dose: "50 mg",
      price_EGP: 104.37
    },
    {
      id: 502,
      specialty: "Oncologist",
      brand_name: "Herceptin 502",
      generic_name: "Trastuzumab",
      dose: "10 mg",
      price_EGP: 102.05
    },
    {
      id: 503,
      specialty: "Gynecologist",
      brand_name: "Claritin 503",
      generic_name: "Loratadine",
      dose: "20 mg",
      price_EGP: 139.22
    },
    {
      id: 504,
      specialty: "Psychiatrist",
      brand_name: "Methotrexate 504",
      generic_name: "Methotrexate",
      dose: "50 mg",
      price_EGP: 86.03
    },
    {
      id: 505,
      specialty: "Dermatologist",
      brand_name: "Methotrexate 505",
      generic_name: "Methotrexate",
      dose: "100 mg",
      price_EGP: 137.37
    },
    {
      id: 506,
      specialty: "Oncologist",
      brand_name: "Nexium 506",
      generic_name: "Esomeprazole",
      dose: "50 mg",
      price_EGP: 175.38
    },
    {
      id: 507,
      specialty: "Psychiatrist",
      brand_name: "Ventolin 507",
      generic_name: "Salbutamol",
      dose: "50 mg",
      price_EGP: 11.61
    },
    {
      id: 508,
      specialty: "Endocrinologist",
      brand_name: "Lyrica 508",
      generic_name: "Pregabalin",
      dose: "10 mg",
      price_EGP: 64.62
    },
    {
      id: 509,
      specialty: "Oncologist",
      brand_name: "Coumadin 509",
      generic_name: "Warfarin",
      dose: "100 mg",
      price_EGP: 82.29
    },
    {
      id: 510,
      specialty: "Urologist",
      brand_name: "Nexium 510",
      generic_name: "Esomeprazole",
      dose: "50 mg",
      price_EGP: 143.81
    },
    {
      id: 511,
      specialty: "Gastroenterologist",
      brand_name: "Xalatan 511",
      generic_name: "Latanoprost",
      dose: "20 mg",
      price_EGP: 48.71
    },
    {
      id: 512,
      specialty: "Gynecologist",
      brand_name: "Sensodyne 512",
      generic_name: "Potassium Nitrate",
      dose: "5 mg",
      price_EGP: 164.92
    },
    {
      id: 513,
      specialty: "Cardiologist",
      brand_name: "Lipitor 513",
      generic_name: "Atorvastatin",
      dose: "20 mg",
      price_EGP: 111.28
    },
    {
      id: 514,
      specialty: "Nephrologist",
      brand_name: "Lasix 514",
      generic_name: "Furosemide",
      dose: "100 mg",
      price_EGP: 9.85
    },
    {
      id: 515,
      specialty: "Allergist",
      brand_name: "Paracetamol 515",
      generic_name: "Acetaminophen",
      dose: "10 mg",
      price_EGP: 36.42
    },
    {
      id: 516,
      specialty: "Gastroenterologist",
      brand_name: "Paracetamol 516",
      generic_name: "Acetaminophen",
      dose: "100 mg",
      price_EGP: 183.13
    },
    {
      id: 517,
      specialty: "Pulmonologist",
      brand_name: "Herceptin 517",
      generic_name: "Trastuzumab",
      dose: "50 mg",
      price_EGP: 45.03
    },
    {
      id: 518,
      specialty: "Endocrinologist",
      brand_name: "Sensodyne 518",
      generic_name: "Potassium Nitrate",
      dose: "50 mg",
      price_EGP: 75.51
    },
    {
      id: 519,
      specialty: "Pulmonologist",
      brand_name: "Coumadin 519",
      generic_name: "Warfarin",
      dose: "10 mg",
      price_EGP: 143.88
    },
    {
      id: 520,
      specialty: "Hematologist",
      brand_name: "Lasix 520",
      generic_name: "Furosemide",
      dose: "100 mg",
      price_EGP: 59.25
    },
    {
      id: 521,
      specialty: "Psychiatrist",
      brand_name: "Lipitor 521",
      generic_name: "Atorvastatin",
      dose: "20 mg",
      price_EGP: 168.89
    },
    {
      id: 522,
      specialty: "Orthopedic",
      brand_name: "Augmentin 522",
      generic_name: "Amoxicillin/Clavulanic Acid",
      dose: "5 mg",
      price_EGP: 163.0
    },
    {
      id: 523,
      specialty: "Dentist",
      brand_name: "Lasix 523",
      generic_name: "Furosemide",
      dose: "5 mg",
      price_EGP: 123.61
    },
    {
      id: 524,
      specialty: "Pediatrician",
      brand_name: "Femara 524",
      generic_name: "Letrozole",
      dose: "10 mg",
      price_EGP: 159.32
    },
    {
      id: 525,
      specialty: "Endocrinologist",
      brand_name: "Coumadin 525",
      generic_name: "Warfarin",
      dose: "5 mg",
      price_EGP: 160.39
    },
    {
      id: 526,
      specialty: "Cardiologist",
      brand_name: "Paracetamol 526",
      generic_name: "Acetaminophen",
      dose: "20 mg",
      price_EGP: 72.06
    },
    {
      id: 527,
      specialty: "Rheumatologist",
      brand_name: "Sensodyne 527",
      generic_name: "Potassium Nitrate",
      dose: "10 mg",
      price_EGP: 65.43
    },
    {
      id: 528,
      specialty: "ENT",
      brand_name: "Lyrica 528",
      generic_name: "Pregabalin",
      dose: "100 mg",
      price_EGP: 30.16
    },
    {
      id: 529,
      specialty: "Dermatologist",
      brand_name: "Coumadin 529",
      generic_name: "Warfarin",
      dose: "100 mg",
      price_EGP: 130.09
    },
    {
      id: 530,
      specialty: "Orthopedic",
      brand_name: "Femara 530",
      generic_name: "Letrozole",
      dose: "10 mg",
      price_EGP: 130.93
    },
    {
      id: 531,
      specialty: "ENT",
      brand_name: "Femara 531",
      generic_name: "Letrozole",
      dose: "10 mg",
      price_EGP: 175.13
    },
    {
      id: 532,
      specialty: "Dermatologist",
      brand_name: "Sensodyne 532",
      generic_name: "Potassium Nitrate",
      dose: "5 mg",
      price_EGP: 21.96
    },
    {
      id: 533,
      specialty: "Dentist",
      brand_name: "Voltaren 533",
      generic_name: "Diclofenac",
      dose: "10 mg",
      price_EGP: 68.13
    },
    {
      id: 534,
      specialty: "Nephrologist",
      brand_name: "Femara 534",
      generic_name: "Letrozole",
      dose: "5 mg",
      price_EGP: 194.91
    },
    {
      id: 535,
      specialty: "Hematologist",
      brand_name: "Paracetamol 535",
      generic_name: "Acetaminophen",
      dose: "5 mg",
      price_EGP: 74.47
    },
    {
      id: 536,
      specialty: "Nephrologist",
      brand_name: "Nexium 536",
      generic_name: "Esomeprazole",
      dose: "50 mg",
      price_EGP: 160.88
    },
    {
      id: 537,
      specialty: "General Practitioner",
      brand_name: "Glucophage 537",
      generic_name: "Metformin",
      dose: "10 mg",
      price_EGP: 94.73
    },
    {
      id: 538,
      specialty: "Allergist",
      brand_name: "Panadol 538",
      generic_name: "Acetaminophen",
      dose: "10 mg",
      price_EGP: 104.18
    },
    {
      id: 539,
      specialty: "Pulmonologist",
      brand_name: "Panadol 539",
      generic_name: "Acetaminophen",
      dose: "20 mg",
      price_EGP: 36.93
    },
    {
      id: 540,
      specialty: "Pediatrician",
      brand_name: "Coumadin 540",
      generic_name: "Warfarin",
      dose: "5 mg",
      price_EGP: 171.89
    },
    {
      id: 541,
      specialty: "Nephrologist",
      brand_name: "Accutane 541",
      generic_name: "Isotretinoin",
      dose: "100 mg",
      price_EGP: 50.33
    },
    {
      id: 542,
      specialty: "Neurologist",
      brand_name: "Lipitor 542",
      generic_name: "Atorvastatin",
      dose: "10 mg",
      price_EGP: 124.38
    },
    {
      id: 543,
      specialty: "Hematologist",
      brand_name: "Herceptin 543",
      generic_name: "Trastuzumab",
      dose: "100 mg",
      price_EGP: 123.09
    },
    {
      id: 544,
      specialty: "General Practitioner",
      brand_name: "Zoloft 544",
      generic_name: "Sertraline",
      dose: "20 mg",
      price_EGP: 160.63
    },
    {
      id: 545,
      specialty: "Dermatologist",
      brand_name: "Femara 545",
      generic_name: "Letrozole",
      dose: "10 mg",
      price_EGP: 159.47
    },
    {
      id: 546,
      specialty: "Ophthalmologist",
      brand_name: "Claritin 546",
      generic_name: "Loratadine",
      dose: "5 mg",
      price_EGP: 158.07
    },
    {
      id: 547,
      specialty: "Cardiologist",
      brand_name: "Voltaren 547",
      generic_name: "Diclofenac",
      dose: "5 mg",
      price_EGP: 183.85
    },
    {
      id: 548,
      specialty: "Neurologist",
      brand_name: "Herceptin 548",
      generic_name: "Trastuzumab",
      dose: "100 mg",
      price_EGP: 136.2
    },
    {
      id: 549,
      specialty: "Gastroenterologist",
      brand_name: "Lasix 549",
      generic_name: "Furosemide",
      dose: "100 mg",
      price_EGP: 44.25
    },
    {
      id: 550,
      specialty: "Pediatrician",
      brand_name: "Cialis 550",
      generic_name: "Tadalafil",
      dose: "20 mg",
      price_EGP: 107.71
    },
    {
      id: 551,
      specialty: "Pulmonologist",
      brand_name: "Claritin 551",
      generic_name: "Loratadine",
      dose: "50 mg",
      price_EGP: 57.51
    },
    {
      id: 552,
      specialty: "Dentist",
      brand_name: "Cialis 552",
      generic_name: "Tadalafil",
      dose: "20 mg",
      price_EGP: 27.52
    },
    {
      id: 553,
      specialty: "Oncologist",
      brand_name: "Lipitor 553",
      generic_name: "Atorvastatin",
      dose: "20 mg",
      price_EGP: 165.58
    },
    {
      id: 554,
      specialty: "Pulmonologist",
      brand_name: "Paracetamol 554",
      generic_name: "Acetaminophen",
      dose: "10 mg",
      price_EGP: 140.75
    },
    {
      id: 555,
      specialty: "Allergist",
      brand_name: "Xalatan 555",
      generic_name: "Latanoprost",
      dose: "50 mg",
      price_EGP: 109.32
    },
    {
      id: 556,
      specialty: "Cardiologist",
      brand_name: "Cialis 556",
      generic_name: "Tadalafil",
      dose: "100 mg",
      price_EGP: 131.82
    },
    {
      id: 557,
      specialty: "Endocrinologist",
      brand_name: "Paracetamol 557",
      generic_name: "Acetaminophen",
      dose: "100 mg",
      price_EGP: 163.37
    },
    {
      id: 558,
      specialty: "Cardiologist",
      brand_name: "Accutane 558",
      generic_name: "Isotretinoin",
      dose: "100 mg",
      price_EGP: 141.21
    },
    {
      id: 559,
      specialty: "Rheumatologist",
      brand_name: "Cialis 559",
      generic_name: "Tadalafil",
      dose: "100 mg",
      price_EGP: 197.4
    },
    {
      id: 560,
      specialty: "Endocrinologist",
      brand_name: "Herceptin 560",
      generic_name: "Trastuzumab",
      dose: "10 mg",
      price_EGP: 12.28
    },
    {
      id: 561,
      specialty: "Gynecologist",
      brand_name: "Lipitor 561",
      generic_name: "Atorvastatin",
      dose: "50 mg",
      price_EGP: 196.49
    },
    {
      id: 562,
      specialty: "Gastroenterologist",
      brand_name: "Augmentin 562",
      generic_name: "Amoxicillin/Clavulanic Acid",
      dose: "20 mg",
      price_EGP: 160.76
    },
    {
      id: 563,
      specialty: "Allergist",
      brand_name: "Xalatan 563",
      generic_name: "Latanoprost",
      dose: "10 mg",
      price_EGP: 107.04
    },
    {
      id: 564,
      specialty: "Allergist",
      brand_name: "Paracetamol 564",
      generic_name: "Acetaminophen",
      dose: "5 mg",
      price_EGP: 56.66
    },
    {
      id: 565,
      specialty: "General Practitioner",
      brand_name: "Sensodyne 565",
      generic_name: "Potassium Nitrate",
      dose: "5 mg",
      price_EGP: 72.07
    },
    {
      id: 566,
      specialty: "Dermatologist",
      brand_name: "Lyrica 566",
      generic_name: "Pregabalin",
      dose: "50 mg",
      price_EGP: 138.24
    },
    {
      id: 567,
      specialty: "Rheumatologist",
      brand_name: "Voltaren 567",
      generic_name: "Diclofenac",
      dose: "10 mg",
      price_EGP: 198.44
    },
    {
      id: 568,
      specialty: "Allergist",
      brand_name: "Voltaren 568",
      generic_name: "Diclofenac",
      dose: "5 mg",
      price_EGP: 88.87
    },
    {
      id: 569,
      specialty: "Allergist",
      brand_name: "Zoloft 569",
      generic_name: "Sertraline",
      dose: "50 mg",
      price_EGP: 107.03
    },
    {
      id: 570,
      specialty: "Dermatologist",
      brand_name: "Ventolin 570",
      generic_name: "Salbutamol",
      dose: "10 mg",
      price_EGP: 120.09
    },
    {
      id: 571,
      specialty: "Psychiatrist",
      brand_name: "Paracetamol 571",
      generic_name: "Acetaminophen",
      dose: "5 mg",
      price_EGP: 151.7
    },
    {
      id: 572,
      specialty: "Endocrinologist",
      brand_name: "Augmentin 572",
      generic_name: "Amoxicillin/Clavulanic Acid",
      dose: "100 mg",
      price_EGP: 192.85
    },
    {
      id: 573,
      specialty: "Nephrologist",
      brand_name: "Lyrica 573",
      generic_name: "Pregabalin",
      dose: "100 mg",
      price_EGP: 31.91
    },
    {
      id: 574,
      specialty: "Pediatrician",
      brand_name: "Panadol 574",
      generic_name: "Acetaminophen",
      dose: "10 mg",
      price_EGP: 51.37
    },
    {
      id: 575,
      specialty: "Neurologist",
      brand_name: "Ventolin 575",
      generic_name: "Salbutamol",
      dose: "5 mg",
      price_EGP: 95.56
    },
    {
      id: 576,
      specialty: "Allergist",
      brand_name: "Accutane 576",
      generic_name: "Isotretinoin",
      dose: "10 mg",
      price_EGP: 38.04
    },
    {
      id: 577,
      specialty: "Hematologist",
      brand_name: "Lasix 577",
      generic_name: "Furosemide",
      dose: "5 mg",
      price_EGP: 167.76
    },
    {
      id: 578,
      specialty: "Orthopedic",
      brand_name: "Panadol 578",
      generic_name: "Acetaminophen",
      dose: "100 mg",
      price_EGP: 142.67
    },
    {
      id: 579,
      specialty: "Endocrinologist",
      brand_name: "Paracetamol 579",
      generic_name: "Acetaminophen",
      dose: "20 mg",
      price_EGP: 22.87
    },
    {
      id: 580,
      specialty: "Gastroenterologist",
      brand_name: "Coumadin 580",
      generic_name: "Warfarin",
      dose: "10 mg",
      price_EGP: 55.37
    },
    {
      id: 581,
      specialty: "Urologist",
      brand_name: "Sensodyne 581",
      generic_name: "Potassium Nitrate",
      dose: "100 mg",
      price_EGP: 14.93
    },
    {
      id: 582,
      specialty: "Nephrologist",
      brand_name: "Glucophage 582",
      generic_name: "Metformin",
      dose: "5 mg",
      price_EGP: 143.19
    },
    {
      id: 583,
      specialty: "ENT",
      brand_name: "Paracetamol 583",
      generic_name: "Acetaminophen",
      dose: "5 mg",
      price_EGP: 156.59
    },
    {
      id: 584,
      specialty: "Dentist",
      brand_name: "Lipitor 584",
      generic_name: "Atorvastatin",
      dose: "5 mg",
      price_EGP: 115.01
    },
    {
      id: 585,
      specialty: "Rheumatologist",
      brand_name: "Accutane 585",
      generic_name: "Isotretinoin",
      dose: "100 mg",
      price_EGP: 141.11
    },
    {
      id: 586,
      specialty: "Gynecologist",
      brand_name: "Lyrica 586",
      generic_name: "Pregabalin",
      dose: "100 mg",
      price_EGP: 197.13
    },
    {
      id: 587,
      specialty: "Rheumatologist",
      brand_name: "Nexium 587",
      generic_name: "Esomeprazole",
      dose: "10 mg",
      price_EGP: 10.64
    },
    {
      id: 588,
      specialty: "Endocrinologist",
      brand_name: "Femara 588",
      generic_name: "Letrozole",
      dose: "10 mg",
      price_EGP: 123.53
    },
    {
      id: 589,
      specialty: "Hematologist",
      brand_name: "Augmentin 589",
      generic_name: "Amoxicillin/Clavulanic Acid",
      dose: "50 mg",
      price_EGP: 129.67
    },
    {
      id: 590,
      specialty: "General Practitioner",
      brand_name: "Claritin 590",
      generic_name: "Loratadine",
      dose: "10 mg",
      price_EGP: 125.63
    },
    {
      id: 591,
      specialty: "Ophthalmologist",
      brand_name: "Accutane 591",
      generic_name: "Isotretinoin",
      dose: "100 mg",
      price_EGP: 96.07
    },
    {
      id: 592,
      specialty: "Hematologist",
      brand_name: "Glucophage 592",
      generic_name: "Metformin",
      dose: "5 mg",
      price_EGP: 124.95
    },
    {
      id: 593,
      specialty: "Urologist",
      brand_name: "Cialis 593",
      generic_name: "Tadalafil",
      dose: "50 mg",
      price_EGP: 52.43
    },
    {
      id: 594,
      specialty: "Urologist",
      brand_name: "Glucophage 594",
      generic_name: "Metformin",
      dose: "20 mg",
      price_EGP: 169.8
    },
    {
      id: 595,
      specialty: "General Practitioner",
      brand_name: "Femara 595",
      generic_name: "Letrozole",
      dose: "100 mg",
      price_EGP: 174.14
    },
    {
      id: 596,
      specialty: "General Practitioner",
      brand_name: "Voltaren 596",
      generic_name: "Diclofenac",
      dose: "5 mg",
      price_EGP: 112.97
    },
    {
      id: 597,
      specialty: "Oncologist",
      brand_name: "Xalatan 597",
      generic_name: "Latanoprost",
      dose: "20 mg",
      price_EGP: 85.9
    },
    {
      id: 598,
      specialty: "Ophthalmologist",
      brand_name: "Accutane 598",
      generic_name: "Isotretinoin",
      dose: "5 mg",
      price_EGP: 50.62
    },
    {
      id: 599,
      specialty: "Orthopedic",
      brand_name: "Xalatan 599",
      generic_name: "Latanoprost",
      dose: "10 mg",
      price_EGP: 138.19
    },
    {
      id: 600,
      specialty: "Oncologist",
      brand_name: "Paracetamol 600",
      generic_name: "Acetaminophen",
      dose: "20 mg",
      price_EGP: 150.33
    },
    {
      id: 601,
      specialty: "Rheumatologist",
      brand_name: "Augmentin 601",
      generic_name: "Amoxicillin/Clavulanic Acid",
      dose: "100 mg",
      price_EGP: 124.0
    },
    {
      id: 602,
      specialty: "Gynecologist",
      brand_name: "Paracetamol 602",
      generic_name: "Acetaminophen",
      dose: "10 mg",
      price_EGP: 197.64
    },
    {
      id: 603,
      specialty: "Gastroenterologist",
      brand_name: "Glucophage 603",
      generic_name: "Metformin",
      dose: "20 mg",
      price_EGP: 114.36
    },
    {
      id: 604,
      specialty: "Dermatologist",
      brand_name: "Coumadin 604",
      generic_name: "Warfarin",
      dose: "20 mg",
      price_EGP: 165.94
    },
    {
      id: 605,
      specialty: "Dentist",
      brand_name: "Nexium 605",
      generic_name: "Esomeprazole",
      dose: "20 mg",
      price_EGP: 132.07
    },
    {
      id: 606,
      specialty: "Psychiatrist",
      brand_name: "Lipitor 606",
      generic_name: "Atorvastatin",
      dose: "5 mg",
      price_EGP: 61.65
    },
    {
      id: 607,
      specialty: "Ophthalmologist",
      brand_name: "Paracetamol 607",
      generic_name: "Acetaminophen",
      dose: "100 mg",
      price_EGP: 147.07
    },
    {
      id: 608,
      specialty: "Pediatrician",
      brand_name: "Nexium 608",
      generic_name: "Esomeprazole",
      dose: "20 mg",
      price_EGP: 168.9
    },
    {
      id: 609,
      specialty: "Pediatrician",
      brand_name: "Panadol 609",
      generic_name: "Acetaminophen",
      dose: "20 mg",
      price_EGP: 137.42
    },
    {
      id: 610,
      specialty: "General Practitioner",
      brand_name: "Xalatan 610",
      generic_name: "Latanoprost",
      dose: "50 mg",
      price_EGP: 194.24
    },
    {
      id: 611,
      specialty: "Dentist",
      brand_name: "Glucophage 611",
      generic_name: "Metformin",
      dose: "50 mg",
      price_EGP: 158.21
    },
    {
      id: 612,
      specialty: "Dentist",
      brand_name: "Cialis 612",
      generic_name: "Tadalafil",
      dose: "100 mg",
      price_EGP: 60.84
    },
    {
      id: 613,
      specialty: "Hematologist",
      brand_name: "Zoloft 613",
      generic_name: "Sertraline",
      dose: "50 mg",
      price_EGP: 58.0
    },
    {
      id: 614,
      specialty: "Urologist",
      brand_name: "Ventolin 614",
      generic_name: "Salbutamol",
      dose: "20 mg",
      price_EGP: 16.36
    },
    {
      id: 615,
      specialty: "Gynecologist",
      brand_name: "Herceptin 615",
      generic_name: "Trastuzumab",
      dose: "10 mg",
      price_EGP: 172.17
    },
    {
      id: 616,
      specialty: "Psychiatrist",
      brand_name: "Coumadin 616",
      generic_name: "Warfarin",
      dose: "10 mg",
      price_EGP: 172.92
    },
    {
      id: 617,
      specialty: "Hematologist",
      brand_name: "Augmentin 617",
      generic_name: "Amoxicillin/Clavulanic Acid",
      dose: "100 mg",
      price_EGP: 113.02
    },
    {
      id: 618,
      specialty: "General Practitioner",
      brand_name: "Augmentin 618",
      generic_name: "Amoxicillin/Clavulanic Acid",
      dose: "5 mg",
      price_EGP: 121.47
    },
    {
      id: 619,
      specialty: "Ophthalmologist",
      brand_name: "Coumadin 619",
      generic_name: "Warfarin",
      dose: "20 mg",
      price_EGP: 178.81
    },
    {
      id: 620,
      specialty: "Oncologist",
      brand_name: "Ventolin 620",
      generic_name: "Salbutamol",
      dose: "100 mg",
      price_EGP: 194.12
    },
    {
      id: 621,
      specialty: "Cardiologist",
      brand_name: "Claritin 621",
      generic_name: "Loratadine",
      dose: "100 mg",
      price_EGP: 137.31
    },
    {
      id: 622,
      specialty: "Endocrinologist",
      brand_name: "Nexium 622",
      generic_name: "Esomeprazole",
      dose: "5 mg",
      price_EGP: 94.01
    },
    {
      id: 623,
      specialty: "ENT",
      brand_name: "Femara 623",
      generic_name: "Letrozole",
      dose: "50 mg",
      price_EGP: 188.36
    },
    {
      id: 624,
      specialty: "Pulmonologist",
      brand_name: "Lasix 624",
      generic_name: "Furosemide",
      dose: "20 mg",
      price_EGP: 141.76
    },
    {
      id: 625,
      specialty: "Dermatologist",
      brand_name: "Paracetamol 625",
      generic_name: "Acetaminophen",
      dose: "10 mg",
      price_EGP: 88.73
    },
    {
      id: 626,
      specialty: "General Practitioner",
      brand_name: "Zoloft 626",
      generic_name: "Sertraline",
      dose: "100 mg",
      price_EGP: 64.88
    },
    {
      id: 627,
      specialty: "Rheumatologist",
      brand_name: "Methotrexate 627",
      generic_name: "Methotrexate",
      dose: "100 mg",
      price_EGP: 141.67
    },
    {
      id: 628,
      specialty: "Neurologist",
      brand_name: "Lipitor 628",
      generic_name: "Atorvastatin",
      dose: "50 mg",
      price_EGP: 37.82
    },
    {
      id: 629,
      specialty: "Hematologist",
      brand_name: "Methotrexate 629",
      generic_name: "Methotrexate",
      dose: "10 mg",
      price_EGP: 69.35
    },
    {
      id: 630,
      specialty: "Dentist",
      brand_name: "Voltaren 630",
      generic_name: "Diclofenac",
      dose: "10 mg",
      price_EGP: 14.53
    },
    {
      id: 631,
      specialty: "General Practitioner",
      brand_name: "Paracetamol 631",
      generic_name: "Acetaminophen",
      dose: "10 mg",
      price_EGP: 147.24
    },
    {
      id: 632,
      specialty: "Pulmonologist",
      brand_name: "Lasix 632",
      generic_name: "Furosemide",
      dose: "100 mg",
      price_EGP: 46.03
    },
    {
      id: 633,
      specialty: "Allergist",
      brand_name: "Lipitor 633",
      generic_name: "Atorvastatin",
      dose: "20 mg",
      price_EGP: 117.15
    },
    {
      id: 634,
      specialty: "Oncologist",
      brand_name: "Ventolin 634",
      generic_name: "Salbutamol",
      dose: "50 mg",
      price_EGP: 93.6
    },
    {
      id: 635,
      specialty: "General Practitioner",
      brand_name: "Lasix 635",
      generic_name: "Furosemide",
      dose: "10 mg",
      price_EGP: 77.21
    },
    {
      id: 636,
      specialty: "Ophthalmologist",
      brand_name: "Glucophage 636",
      generic_name: "Metformin",
      dose: "10 mg",
      price_EGP: 117.83
    },
    {
      id: 637,
      specialty: "Pediatrician",
      brand_name: "Herceptin 637",
      generic_name: "Trastuzumab",
      dose: "100 mg",
      price_EGP: 18.45
    },
    {
      id: 638,
      specialty: "ENT",
      brand_name: "Augmentin 638",
      generic_name: "Amoxicillin/Clavulanic Acid",
      dose: "100 mg",
      price_EGP: 42.27
    },
    {
      id: 639,
      specialty: "ENT",
      brand_name: "Lyrica 639",
      generic_name: "Pregabalin",
      dose: "100 mg",
      price_EGP: 61.13
    },
    {
      id: 640,
      specialty: "Oncologist",
      brand_name: "Glucophage 640",
      generic_name: "Metformin",
      dose: "20 mg",
      price_EGP: 118.74
    },
    {
      id: 641,
      specialty: "Allergist",
      brand_name: "Lyrica 641",
      generic_name: "Pregabalin",
      dose: "50 mg",
      price_EGP: 57.9
    },
    {
      id: 642,
      specialty: "Ophthalmologist",
      brand_name: "Zoloft 642",
      generic_name: "Sertraline",
      dose: "20 mg",
      price_EGP: 123.16
    },
    {
      id: 643,
      specialty: "Allergist",
      brand_name: "Lyrica 643",
      generic_name: "Pregabalin",
      dose: "50 mg",
      price_EGP: 46.44
    },
    {
      id: 644,
      specialty: "Urologist",
      brand_name: "Zoloft 644",
      generic_name: "Sertraline",
      dose: "20 mg",
      price_EGP: 62.88
    },
    {
      id: 645,
      specialty: "Endocrinologist",
      brand_name: "Voltaren 645",
      generic_name: "Diclofenac",
      dose: "5 mg",
      price_EGP: 105.86
    },
    {
      id: 646,
      specialty: "Psychiatrist",
      brand_name: "Glucophage 646",
      generic_name: "Metformin",
      dose: "20 mg",
      price_EGP: 143.53
    },
    {
      id: 647,
      specialty: "Gynecologist",
      brand_name: "Zoloft 647",
      generic_name: "Sertraline",
      dose: "20 mg",
      price_EGP: 118.45
    },
    {
      id: 648,
      specialty: "ENT",
      brand_name: "Lasix 648",
      generic_name: "Furosemide",
      dose: "5 mg",
      price_EGP: 54.93
    },
    {
      id: 649,
      specialty: "Pediatrician",
      brand_name: "Cialis 649",
      generic_name: "Tadalafil",
      dose: "50 mg",
      price_EGP: 75.04
    },
    {
      id: 650,
      specialty: "Gastroenterologist",
      brand_name: "Panadol 650",
      generic_name: "Acetaminophen",
      dose: "5 mg",
      price_EGP: 45.75
    },
    {
      id: 651,
      specialty: "Dermatologist",
      brand_name: "Panadol 651",
      generic_name: "Acetaminophen",
      dose: "5 mg",
      price_EGP: 180.88
    },
    {
      id: 652,
      specialty: "Dentist",
      brand_name: "Lipitor 652",
      generic_name: "Atorvastatin",
      dose: "100 mg",
      price_EGP: 42.69
    },
    {
      id: 653,
      specialty: "Orthopedic",
      brand_name: "Lipitor 653",
      generic_name: "Atorvastatin",
      dose: "20 mg",
      price_EGP: 73.87
    },
    {
      id: 654,
      specialty: "Pulmonologist",
      brand_name: "Augmentin 654",
      generic_name: "Amoxicillin/Clavulanic Acid",
      dose: "50 mg",
      price_EGP: 147.11
    },
    {
      id: 655,
      specialty: "Pediatrician",
      brand_name: "Coumadin 655",
      generic_name: "Warfarin",
      dose: "20 mg",
      price_EGP: 155.08
    },
    {
      id: 656,
      specialty: "Rheumatologist",
      brand_name: "Methotrexate 656",
      generic_name: "Methotrexate",
      dose: "20 mg",
      price_EGP: 137.95
    },
    {
      id: 657,
      specialty: "Orthopedic",
      brand_name: "Methotrexate 657",
      generic_name: "Methotrexate",
      dose: "10 mg",
      price_EGP: 121.29
    },
    {
      id: 658,
      specialty: "Ophthalmologist",
      brand_name: "Panadol 658",
      generic_name: "Acetaminophen",
      dose: "20 mg",
      price_EGP: 161.85
    },
    {
      id: 659,
      specialty: "Urologist",
      brand_name: "Lipitor 659",
      generic_name: "Atorvastatin",
      dose: "100 mg",
      price_EGP: 94.26
    },
    {
      id: 660,
      specialty: "Nephrologist",
      brand_name: "Voltaren 660",
      generic_name: "Diclofenac",
      dose: "5 mg",
      price_EGP: 184.16
    },
    {
      id: 661,
      specialty: "ENT",
      brand_name: "Voltaren 661",
      generic_name: "Diclofenac",
      dose: "100 mg",
      price_EGP: 30.65
    },
    {
      id: 662,
      specialty: "Gastroenterologist",
      brand_name: "Femara 662",
      generic_name: "Letrozole",
      dose: "5 mg",
      price_EGP: 158.01
    },
    {
      id: 663,
      specialty: "Pulmonologist",
      brand_name: "Herceptin 663",
      generic_name: "Trastuzumab",
      dose: "10 mg",
      price_EGP: 116.29
    },
    {
      id: 664,
      specialty: "ENT",
      brand_name: "Accutane 664",
      generic_name: "Isotretinoin",
      dose: "100 mg",
      price_EGP: 158.98
    },
    {
      id: 665,
      specialty: "Ophthalmologist",
      brand_name: "Sensodyne 665",
      generic_name: "Potassium Nitrate",
      dose: "10 mg",
      price_EGP: 32.7
    },
    {
      id: 666,
      specialty: "Pulmonologist",
      brand_name: "Coumadin 666",
      generic_name: "Warfarin",
      dose: "100 mg",
      price_EGP: 67.91
    },
    {
      id: 667,
      specialty: "Neurologist",
      brand_name: "Ventolin 667",
      generic_name: "Salbutamol",
      dose: "10 mg",
      price_EGP: 114.6
    },
    {
      id: 668,
      specialty: "Ophthalmologist",
      brand_name: "Claritin 668",
      generic_name: "Loratadine",
      dose: "10 mg",
      price_EGP: 198.85
    },
    {
      id: 669,
      specialty: "Gastroenterologist",
      brand_name: "Ventolin 669",
      generic_name: "Salbutamol",
      dose: "20 mg",
      price_EGP: 142.04
    },
    {
      id: 670,
      specialty: "Dentist",
      brand_name: "Lipitor 670",
      generic_name: "Atorvastatin",
      dose: "5 mg",
      price_EGP: 149.87
    },
    {
      id: 671,
      specialty: "ENT",
      brand_name: "Lipitor 671",
      generic_name: "Atorvastatin",
      dose: "100 mg",
      price_EGP: 27.77
    },
    {
      id: 672,
      specialty: "Orthopedic",
      brand_name: "Sensodyne 672",
      generic_name: "Potassium Nitrate",
      dose: "20 mg",
      price_EGP: 53.69
    },
    {
      id: 673,
      specialty: "Pediatrician",
      brand_name: "Femara 673",
      generic_name: "Letrozole",
      dose: "50 mg",
      price_EGP: 20.08
    },
    {
      id: 674,
      specialty: "Gastroenterologist",
      brand_name: "Sensodyne 674",
      generic_name: "Potassium Nitrate",
      dose: "10 mg",
      price_EGP: 82.21
    },
    {
      id: 675,
      specialty: "Oncologist",
      brand_name: "Methotrexate 675",
      generic_name: "Methotrexate",
      dose: "5 mg",
      price_EGP: 144.88
    },
    {
      id: 676,
      specialty: "Orthopedic",
      brand_name: "Zoloft 676",
      generic_name: "Sertraline",
      dose: "10 mg",
      price_EGP: 171.21
    },
    {
      id: 677,
      specialty: "Rheumatologist",
      brand_name: "Claritin 677",
      generic_name: "Loratadine",
      dose: "100 mg",
      price_EGP: 179.13
    },
    {
      id: 678,
      specialty: "Dermatologist",
      brand_name: "Lipitor 678",
      generic_name: "Atorvastatin",
      dose: "5 mg",
      price_EGP: 68.84
    },
    {
      id: 679,
      specialty: "Ophthalmologist",
      brand_name: "Nexium 679",
      generic_name: "Esomeprazole",
      dose: "100 mg",
      price_EGP: 109.45
    },
    {
      id: 680,
      specialty: "Gynecologist",
      brand_name: "Zoloft 680",
      generic_name: "Sertraline",
      dose: "5 mg",
      price_EGP: 89.39
    },
    {
      id: 681,
      specialty: "Gynecologist",
      brand_name: "Glucophage 681",
      generic_name: "Metformin",
      dose: "5 mg",
      price_EGP: 167.45
    },
    {
      id: 682,
      specialty: "Pulmonologist",
      brand_name: "Zoloft 682",
      generic_name: "Sertraline",
      dose: "20 mg",
      price_EGP: 176.38
    },
    {
      id: 683,
      specialty: "ENT",
      brand_name: "Coumadin 683",
      generic_name: "Warfarin",
      dose: "20 mg",
      price_EGP: 84.65
    },
    {
      id: 684,
      specialty: "ENT",
      brand_name: "Coumadin 684",
      generic_name: "Warfarin",
      dose: "20 mg",
      price_EGP: 149.26
    },
    {
      id: 685,
      specialty: "General Practitioner",
      brand_name: "Zoloft 685",
      generic_name: "Sertraline",
      dose: "100 mg",
      price_EGP: 149.21
    },
    {
      id: 686,
      specialty: "Pediatrician",
      brand_name: "Methotrexate 686",
      generic_name: "Methotrexate",
      dose: "50 mg",
      price_EGP: 6.33
    },
    {
      id: 687,
      specialty: "ENT",
      brand_name: "Coumadin 687",
      generic_name: "Warfarin",
      dose: "5 mg",
      price_EGP: 120.09
    },
    {
      id: 688,
      specialty: "Dermatologist",
      brand_name: "Femara 688",
      generic_name: "Letrozole",
      dose: "50 mg",
      price_EGP: 73.35
    },
    {
      id: 689,
      specialty: "ENT",
      brand_name: "Sensodyne 689",
      generic_name: "Potassium Nitrate",
      dose: "5 mg",
      price_EGP: 133.96
    },
    {
      id: 690,
      specialty: "ENT",
      brand_name: "Methotrexate 690",
      generic_name: "Methotrexate",
      dose: "10 mg",
      price_EGP: 139.31
    },
    {
      id: 691,
      specialty: "Neurologist",
      brand_name: "Lasix 691",
      generic_name: "Furosemide",
      dose: "100 mg",
      price_EGP: 151.75
    },
    {
      id: 692,
      specialty: "ENT",
      brand_name: "Claritin 692",
      generic_name: "Loratadine",
      dose: "5 mg",
      price_EGP: 196.18
    },
    {
      id: 693,
      specialty: "Allergist",
      brand_name: "Herceptin 693",
      generic_name: "Trastuzumab",
      dose: "20 mg",
      price_EGP: 73.88
    },
    {
      id: 694,
      specialty: "Orthopedic",
      brand_name: "Coumadin 694",
      generic_name: "Warfarin",
      dose: "100 mg",
      price_EGP: 65.3
    },
    {
      id: 695,
      specialty: "Dermatologist",
      brand_name: "Claritin 695",
      generic_name: "Loratadine",
      dose: "50 mg",
      price_EGP: 89.06
    },
    {
      id: 696,
      specialty: "Pulmonologist",
      brand_name: "Coumadin 696",
      generic_name: "Warfarin",
      dose: "10 mg",
      price_EGP: 111.51
    },
    {
      id: 697,
      specialty: "Dentist",
      brand_name: "Methotrexate 697",
      generic_name: "Methotrexate",
      dose: "20 mg",
      price_EGP: 149.69
    },
    {
      id: 698,
      specialty: "Ophthalmologist",
      brand_name: "Accutane 698",
      generic_name: "Isotretinoin",
      dose: "5 mg",
      price_EGP: 95.01
    },
    {
      id: 699,
      specialty: "Gynecologist",
      brand_name: "Xalatan 699",
      generic_name: "Latanoprost",
      dose: "100 mg",
      price_EGP: 180.82
    },
    {
      id: 700,
      specialty: "Neurologist",
      brand_name: "Ventolin 700",
      generic_name: "Salbutamol",
      dose: "100 mg",
      price_EGP: 151.78
    },
    {
      id: 701,
      specialty: "Cardiologist",
      brand_name: "Lipitor 701",
      generic_name: "Atorvastatin",
      dose: "20 mg",
      price_EGP: 44.55
    },
    {
      id: 702,
      specialty: "General Practitioner",
      brand_name: "Xalatan 702",
      generic_name: "Latanoprost",
      dose: "20 mg",
      price_EGP: 91.28
    },
    {
      id: 703,
      specialty: "Hematologist",
      brand_name: "Voltaren 703",
      generic_name: "Diclofenac",
      dose: "10 mg",
      price_EGP: 91.29
    },
    {
      id: 704,
      specialty: "Rheumatologist",
      brand_name: "Femara 704",
      generic_name: "Letrozole",
      dose: "50 mg",
      price_EGP: 94.47
    },
    {
      id: 705,
      specialty: "ENT",
      brand_name: "Lipitor 705",
      generic_name: "Atorvastatin",
      dose: "20 mg",
      price_EGP: 87.78
    },
    {
      id: 706,
      specialty: "Dermatologist",
      brand_name: "Glucophage 706",
      generic_name: "Metformin",
      dose: "100 mg",
      price_EGP: 12.52
    },
    {
      id: 707,
      specialty: "Hematologist",
      brand_name: "Lipitor 707",
      generic_name: "Atorvastatin",
      dose: "20 mg",
      price_EGP: 69.13
    },
    {
      id: 708,
      specialty: "Endocrinologist",
      brand_name: "Femara 708",
      generic_name: "Letrozole",
      dose: "20 mg",
      price_EGP: 174.63
    },
    {
      id: 709,
      specialty: "Cardiologist",
      brand_name: "Coumadin 709",
      generic_name: "Warfarin",
      dose: "10 mg",
      price_EGP: 94.41
    },
    {
      id: 710,
      specialty: "Nephrologist",
      brand_name: "Lipitor 710",
      generic_name: "Atorvastatin",
      dose: "10 mg",
      price_EGP: 56.0
    },
    {
      id: 711,
      specialty: "Hematologist",
      brand_name: "Cialis 711",
      generic_name: "Tadalafil",
      dose: "10 mg",
      price_EGP: 178.72
    },
    {
      id: 712,
      specialty: "General Practitioner",
      brand_name: "Zoloft 712",
      generic_name: "Sertraline",
      dose: "100 mg",
      price_EGP: 83.3
    },
    {
      id: 713,
      specialty: "Oncologist",
      brand_name: "Claritin 713",
      generic_name: "Loratadine",
      dose: "10 mg",
      price_EGP: 26.39
    },
    {
      id: 714,
      specialty: "Psychiatrist",
      brand_name: "Claritin 714",
      generic_name: "Loratadine",
      dose: "5 mg",
      price_EGP: 33.94
    },
    {
      id: 715,
      specialty: "Urologist",
      brand_name: "Paracetamol 715",
      generic_name: "Acetaminophen",
      dose: "50 mg",
      price_EGP: 9.56
    },
    {
      id: 716,
      specialty: "Neurologist",
      brand_name: "Coumadin 716",
      generic_name: "Warfarin",
      dose: "50 mg",
      price_EGP: 28.12
    },
    {
      id: 717,
      specialty: "Cardiologist",
      brand_name: "Femara 717",
      generic_name: "Letrozole",
      dose: "20 mg",
      price_EGP: 86.95
    },
    {
      id: 718,
      specialty: "Dermatologist",
      brand_name: "Lyrica 718",
      generic_name: "Pregabalin",
      dose: "50 mg",
      price_EGP: 128.91
    },
    {
      id: 719,
      specialty: "Orthopedic",
      brand_name: "Panadol 719",
      generic_name: "Acetaminophen",
      dose: "10 mg",
      price_EGP: 110.36
    },
    {
      id: 720,
      specialty: "General Practitioner",
      brand_name: "Nexium 720",
      generic_name: "Esomeprazole",
      dose: "100 mg",
      price_EGP: 21.67
    },
    {
      id: 721,
      specialty: "Endocrinologist",
      brand_name: "Panadol 721",
      generic_name: "Acetaminophen",
      dose: "5 mg",
      price_EGP: 50.93
    },
    {
      id: 722,
      specialty: "Neurologist",
      brand_name: "Ventolin 722",
      generic_name: "Salbutamol",
      dose: "100 mg",
      price_EGP: 194.95
    },
    {
      id: 723,
      specialty: "Nephrologist",
      brand_name: "Voltaren 723",
      generic_name: "Diclofenac",
      dose: "5 mg",
      price_EGP: 28.97
    },
    {
      id: 724,
      specialty: "General Practitioner",
      brand_name: "Coumadin 724",
      generic_name: "Warfarin",
      dose: "20 mg",
      price_EGP: 38.11
    },
    {
      id: 725,
      specialty: "Orthopedic",
      brand_name: "Lipitor 725",
      generic_name: "Atorvastatin",
      dose: "10 mg",
      price_EGP: 62.61
    },
    {
      id: 726,
      specialty: "Neurologist",
      brand_name: "Glucophage 726",
      generic_name: "Metformin",
      dose: "5 mg",
      price_EGP: 124.19
    },
    {
      id: 727,
      specialty: "Endocrinologist",
      brand_name: "Voltaren 727",
      generic_name: "Diclofenac",
      dose: "100 mg",
      price_EGP: 53.78
    },
    {
      id: 728,
      specialty: "Gastroenterologist",
      brand_name: "Coumadin 728",
      generic_name: "Warfarin",
      dose: "10 mg",
      price_EGP: 54.36
    },
    {
      id: 729,
      specialty: "Oncologist",
      brand_name: "Claritin 729",
      generic_name: "Loratadine",
      dose: "10 mg",
      price_EGP: 55.83
    },
    {
      id: 730,
      specialty: "Urologist",
      brand_name: "Sensodyne 730",
      generic_name: "Potassium Nitrate",
      dose: "5 mg",
      price_EGP: 159.75
    },
    {
      id: 731,
      specialty: "Ophthalmologist",
      brand_name: "Xalatan 731",
      generic_name: "Latanoprost",
      dose: "10 mg",
      price_EGP: 145.76
    },
    {
      id: 732,
      specialty: "Orthopedic",
      brand_name: "Herceptin 732",
      generic_name: "Trastuzumab",
      dose: "10 mg",
      price_EGP: 170.8
    },
    {
      id: 733,
      specialty: "Ophthalmologist",
      brand_name: "Lasix 733",
      generic_name: "Furosemide",
      dose: "5 mg",
      price_EGP: 39.46
    },
    {
      id: 734,
      specialty: "Pediatrician",
      brand_name: "Ventolin 734",
      generic_name: "Salbutamol",
      dose: "50 mg",
      price_EGP: 140.56
    },
    {
      id: 735,
      specialty: "Dentist",
      brand_name: "Nexium 735",
      generic_name: "Esomeprazole",
      dose: "100 mg",
      price_EGP: 133.31
    },
    {
      id: 736,
      specialty: "Pulmonologist",
      brand_name: "Paracetamol 736",
      generic_name: "Acetaminophen",
      dose: "10 mg",
      price_EGP: 175.32
    },
    {
      id: 737,
      specialty: "Urologist",
      brand_name: "Lipitor 737",
      generic_name: "Atorvastatin",
      dose: "50 mg",
      price_EGP: 158.69
    },
    {
      id: 738,
      specialty: "Urologist",
      brand_name: "Xalatan 738",
      generic_name: "Latanoprost",
      dose: "100 mg",
      price_EGP: 77.34
    },
    {
      id: 739,
      specialty: "Urologist",
      brand_name: "Claritin 739",
      generic_name: "Loratadine",
      dose: "100 mg",
      price_EGP: 135.21
    },
    {
      id: 740,
      specialty: "Psychiatrist",
      brand_name: "Ventolin 740",
      generic_name: "Salbutamol",
      dose: "50 mg",
      price_EGP: 133.91
    },
    {
      id: 741,
      specialty: "Endocrinologist",
      brand_name: "Lasix 741",
      generic_name: "Furosemide",
      dose: "100 mg",
      price_EGP: 129.58
    },
    {
      id: 742,
      specialty: "ENT",
      brand_name: "Augmentin 742",
      generic_name: "Amoxicillin/Clavulanic Acid",
      dose: "50 mg",
      price_EGP: 100.05
    },
    {
      id: 743,
      specialty: "Cardiologist",
      brand_name: "Accutane 743",
      generic_name: "Isotretinoin",
      dose: "100 mg",
      price_EGP: 37.47
    },
    {
      id: 744,
      specialty: "Oncologist",
      brand_name: "Voltaren 744",
      generic_name: "Diclofenac",
      dose: "5 mg",
      price_EGP: 167.49
    },
    {
      id: 745,
      specialty: "Psychiatrist",
      brand_name: "Coumadin 745",
      generic_name: "Warfarin",
      dose: "100 mg",
      price_EGP: 5.94
    },
    {
      id: 746,
      specialty: "Cardiologist",
      brand_name: "Accutane 746",
      generic_name: "Isotretinoin",
      dose: "10 mg",
      price_EGP: 158.74
    },
    {
      id: 747,
      specialty: "Ophthalmologist",
      brand_name: "Panadol 747",
      generic_name: "Acetaminophen",
      dose: "20 mg",
      price_EGP: 47.03
    },
    {
      id: 748,
      specialty: "Orthopedic",
      brand_name: "Augmentin 748",
      generic_name: "Amoxicillin/Clavulanic Acid",
      dose: "50 mg",
      price_EGP: 89.47
    },
    {
      id: 749,
      specialty: "Nephrologist",
      brand_name: "Methotrexate 749",
      generic_name: "Methotrexate",
      dose: "10 mg",
      price_EGP: 76.16
    },
    {
      id: 750,
      specialty: "Ophthalmologist",
      brand_name: "Lipitor 750",
      generic_name: "Atorvastatin",
      dose: "10 mg",
      price_EGP: 114.84
    },
    {
      id: 751,
      specialty: "Pediatrician",
      brand_name: "Augmentin 751",
      generic_name: "Amoxicillin/Clavulanic Acid",
      dose: "100 mg",
      price_EGP: 124.93
    },
    {
      id: 752,
      specialty: "ENT",
      brand_name: "Femara 752",
      generic_name: "Letrozole",
      dose: "50 mg",
      price_EGP: 137.93
    },
    {
      id: 753,
      specialty: "Rheumatologist",
      brand_name: "Cialis 753",
      generic_name: "Tadalafil",
      dose: "20 mg",
      price_EGP: 54.97
    },
    {
      id: 754,
      specialty: "Urologist",
      brand_name: "Nexium 754",
      generic_name: "Esomeprazole",
      dose: "50 mg",
      price_EGP: 72.93
    },
    {
      id: 755,
      specialty: "Gastroenterologist",
      brand_name: "Ventolin 755",
      generic_name: "Salbutamol",
      dose: "5 mg",
      price_EGP: 137.5
    },
    {
      id: 756,
      specialty: "Dentist",
      brand_name: "Glucophage 756",
      generic_name: "Metformin",
      dose: "10 mg",
      price_EGP: 128.95
    },
    {
      id: 757,
      specialty: "Cardiologist",
      brand_name: "Nexium 757",
      generic_name: "Esomeprazole",
      dose: "20 mg",
      price_EGP: 33.34
    },
    {
      id: 758,
      specialty: "Dermatologist",
      brand_name: "Paracetamol 758",
      generic_name: "Acetaminophen",
      dose: "20 mg",
      price_EGP: 174.96
    },
    {
      id: 759,
      specialty: "Orthopedic",
      brand_name: "Augmentin 759",
      generic_name: "Amoxicillin/Clavulanic Acid",
      dose: "5 mg",
      price_EGP: 7.21
    },
    {
      id: 760,
      specialty: "Neurologist",
      brand_name: "Lasix 760",
      generic_name: "Furosemide",
      dose: "20 mg",
      price_EGP: 36.01
    },
    {
      id: 761,
      specialty: "General Practitioner",
      brand_name: "Cialis 761",
      generic_name: "Tadalafil",
      dose: "5 mg",
      price_EGP: 68.79
    },
    {
      id: 762,
      specialty: "Gynecologist",
      brand_name: "Glucophage 762",
      generic_name: "Metformin",
      dose: "5 mg",
      price_EGP: 106.66
    },
    {
      id: 763,
      specialty: "Neurologist",
      brand_name: "Lasix 763",
      generic_name: "Furosemide",
      dose: "10 mg",
      price_EGP: 89.25
    },
    {
      id: 764,
      specialty: "Psychiatrist",
      brand_name: "Sensodyne 764",
      generic_name: "Potassium Nitrate",
      dose: "5 mg",
      price_EGP: 131.36
    },
    {
      id: 765,
      specialty: "General Practitioner",
      brand_name: "Cialis 765",
      generic_name: "Tadalafil",
      dose: "20 mg",
      price_EGP: 81.29
    },
    {
      id: 766,
      specialty: "Nephrologist",
      brand_name: "Femara 766",
      generic_name: "Letrozole",
      dose: "20 mg",
      price_EGP: 20.22
    },
    {
      id: 767,
      specialty: "Allergist",
      brand_name: "Augmentin 767",
      generic_name: "Amoxicillin/Clavulanic Acid",
      dose: "10 mg",
      price_EGP: 34.44
    },
    {
      id: 768,
      specialty: "Pediatrician",
      brand_name: "Methotrexate 768",
      generic_name: "Methotrexate",
      dose: "100 mg",
      price_EGP: 110.32
    },
    {
      id: 769,
      specialty: "Psychiatrist",
      brand_name: "Panadol 769",
      generic_name: "Acetaminophen",
      dose: "5 mg",
      price_EGP: 124.1
    },
    {
      id: 770,
      specialty: "Pediatrician",
      brand_name: "Herceptin 770",
      generic_name: "Trastuzumab",
      dose: "50 mg",
      price_EGP: 110.86
    },
    {
      id: 771,
      specialty: "Rheumatologist",
      brand_name: "Ventolin 771",
      generic_name: "Salbutamol",
      dose: "20 mg",
      price_EGP: 131.33
    },
    {
      id: 772,
      specialty: "Cardiologist",
      brand_name: "Ventolin 772",
      generic_name: "Salbutamol",
      dose: "100 mg",
      price_EGP: 24.12
    },
    {
      id: 773,
      specialty: "Cardiologist",
      brand_name: "Paracetamol 773",
      generic_name: "Acetaminophen",
      dose: "50 mg",
      price_EGP: 131.81
    },
    {
      id: 774,
      specialty: "Urologist",
      brand_name: "Ventolin 774",
      generic_name: "Salbutamol",
      dose: "5 mg",
      price_EGP: 104.99
    },
    {
      id: 775,
      specialty: "Gynecologist",
      brand_name: "Femara 775",
      generic_name: "Letrozole",
      dose: "5 mg",
      price_EGP: 90.13
    },
    {
      id: 776,
      specialty: "General Practitioner",
      brand_name: "Ventolin 776",
      generic_name: "Salbutamol",
      dose: "100 mg",
      price_EGP: 11.86
    },
    {
      id: 777,
      specialty: "Endocrinologist",
      brand_name: "Lasix 777",
      generic_name: "Furosemide",
      dose: "100 mg",
      price_EGP: 86.09
    },
    {
      id: 778,
      specialty: "Gastroenterologist",
      brand_name: "Ventolin 778",
      generic_name: "Salbutamol",
      dose: "5 mg",
      price_EGP: 177.3
    },
    {
      id: 779,
      specialty: "Psychiatrist",
      brand_name: "Claritin 779",
      generic_name: "Loratadine",
      dose: "50 mg",
      price_EGP: 5.57
    },
    {
      id: 780,
      specialty: "ENT",
      brand_name: "Femara 780",
      generic_name: "Letrozole",
      dose: "50 mg",
      price_EGP: 124.14
    },
    {
      id: 781,
      specialty: "Hematologist",
      brand_name: "Voltaren 781",
      generic_name: "Diclofenac",
      dose: "10 mg",
      price_EGP: 109.69
    },
    {
      id: 782,
      specialty: "Urologist",
      brand_name: "Augmentin 782",
      generic_name: "Amoxicillin/Clavulanic Acid",
      dose: "100 mg",
      price_EGP: 191.9
    },
    {
      id: 783,
      specialty: "Pulmonologist",
      brand_name: "Femara 783",
      generic_name: "Letrozole",
      dose: "50 mg",
      price_EGP: 35.14
    },
    {
      id: 784,
      specialty: "Dentist",
      brand_name: "Lipitor 784",
      generic_name: "Atorvastatin",
      dose: "20 mg",
      price_EGP: 15.22
    },
    {
      id: 785,
      specialty: "Ophthalmologist",
      brand_name: "Methotrexate 785",
      generic_name: "Methotrexate",
      dose: "10 mg",
      price_EGP: 188.02
    },
    {
      id: 786,
      specialty: "Endocrinologist",
      brand_name: "Glucophage 786",
      generic_name: "Metformin",
      dose: "10 mg",
      price_EGP: 198.35
    },
    {
      id: 787,
      specialty: "Pediatrician",
      brand_name: "Lipitor 787",
      generic_name: "Atorvastatin",
      dose: "5 mg",
      price_EGP: 149.7
    },
    {
      id: 788,
      specialty: "Gastroenterologist",
      brand_name: "Panadol 788",
      generic_name: "Acetaminophen",
      dose: "5 mg",
      price_EGP: 193.51
    },
    {
      id: 789,
      specialty: "Cardiologist",
      brand_name: "Lipitor 789",
      generic_name: "Atorvastatin",
      dose: "5 mg",
      price_EGP: 66.03
    },
    {
      id: 790,
      specialty: "Rheumatologist",
      brand_name: "Voltaren 790",
      generic_name: "Diclofenac",
      dose: "20 mg",
      price_EGP: 165.79
    },
    {
      id: 791,
      specialty: "Dentist",
      brand_name: "Coumadin 791",
      generic_name: "Warfarin",
      dose: "100 mg",
      price_EGP: 122.19
    },
    {
      id: 792,
      specialty: "General Practitioner",
      brand_name: "Paracetamol 792",
      generic_name: "Acetaminophen",
      dose: "20 mg",
      price_EGP: 98.51
    },
    {
      id: 793,
      specialty: "Ophthalmologist",
      brand_name: "Accutane 793",
      generic_name: "Isotretinoin",
      dose: "5 mg",
      price_EGP: 110.91
    },
    {
      id: 794,
      specialty: "Gynecologist",
      brand_name: "Accutane 794",
      generic_name: "Isotretinoin",
      dose: "100 mg",
      price_EGP: 127.07
    },
    {
      id: 795,
      specialty: "Urologist",
      brand_name: "Lipitor 795",
      generic_name: "Atorvastatin",
      dose: "50 mg",
      price_EGP: 15.66
    },
    {
      id: 796,
      specialty: "Hematologist",
      brand_name: "Zoloft 796",
      generic_name: "Sertraline",
      dose: "10 mg",
      price_EGP: 81.7
    },
    {
      id: 797,
      specialty: "Pulmonologist",
      brand_name: "Accutane 797",
      generic_name: "Isotretinoin",
      dose: "5 mg",
      price_EGP: 108.03
    },
    {
      id: 798,
      specialty: "General Practitioner",
      brand_name: "Cialis 798",
      generic_name: "Tadalafil",
      dose: "50 mg",
      price_EGP: 41.02
    },
    {
      id: 799,
      specialty: "Pediatrician",
      brand_name: "Paracetamol 799",
      generic_name: "Acetaminophen",
      dose: "50 mg",
      price_EGP: 190.19
    },
    {
      id: 800,
      specialty: "Nephrologist",
      brand_name: "Glucophage 800",
      generic_name: "Metformin",
      dose: "10 mg",
      price_EGP: 194.62
    },
    {
      id: 801,
      specialty: "Neurologist",
      brand_name: "Sensodyne 801",
      generic_name: "Potassium Nitrate",
      dose: "20 mg",
      price_EGP: 131.16
    },
    {
      id: 802,
      specialty: "Endocrinologist",
      brand_name: "Lasix 802",
      generic_name: "Furosemide",
      dose: "100 mg",
      price_EGP: 49.26
    },
    {
      id: 803,
      specialty: "Cardiologist",
      brand_name: "Xalatan 803",
      generic_name: "Latanoprost",
      dose: "50 mg",
      price_EGP: 193.55
    },
    {
      id: 804,
      specialty: "Gastroenterologist",
      brand_name: "Claritin 804",
      generic_name: "Loratadine",
      dose: "100 mg",
      price_EGP: 132.23
    },
    {
      id: 805,
      specialty: "ENT",
      brand_name: "Ventolin 805",
      generic_name: "Salbutamol",
      dose: "20 mg",
      price_EGP: 97.2
    },
    {
      id: 806,
      specialty: "Dentist",
      brand_name: "Augmentin 806",
      generic_name: "Amoxicillin/Clavulanic Acid",
      dose: "20 mg",
      price_EGP: 64.26
    },
    {
      id: 807,
      specialty: "General Practitioner",
      brand_name: "Cialis 807",
      generic_name: "Tadalafil",
      dose: "10 mg",
      price_EGP: 154.36
    },
    {
      id: 808,
      specialty: "ENT",
      brand_name: "Nexium 808",
      generic_name: "Esomeprazole",
      dose: "5 mg",
      price_EGP: 146.68
    },
    {
      id: 809,
      specialty: "Psychiatrist",
      brand_name: "Zoloft 809",
      generic_name: "Sertraline",
      dose: "20 mg",
      price_EGP: 19.83
    },
    {
      id: 810,
      specialty: "General Practitioner",
      brand_name: "Lasix 810",
      generic_name: "Furosemide",
      dose: "10 mg",
      price_EGP: 146.1
    },
    {
      id: 811,
      specialty: "Endocrinologist",
      brand_name: "Zoloft 811",
      generic_name: "Sertraline",
      dose: "5 mg",
      price_EGP: 105.33
    },
    {
      id: 812,
      specialty: "Urologist",
      brand_name: "Nexium 812",
      generic_name: "Esomeprazole",
      dose: "50 mg",
      price_EGP: 18.95
    },
    {
      id: 813,
      specialty: "Nephrologist",
      brand_name: "Femara 813",
      generic_name: "Letrozole",
      dose: "10 mg",
      price_EGP: 30.12
    },
    {
      id: 814,
      specialty: "Rheumatologist",
      brand_name: "Zoloft 814",
      generic_name: "Sertraline",
      dose: "50 mg",
      price_EGP: 171.0
    },
    {
      id: 815,
      specialty: "Urologist",
      brand_name: "Lasix 815",
      generic_name: "Furosemide",
      dose: "50 mg",
      price_EGP: 135.38
    },
    {
      id: 816,
      specialty: "Pulmonologist",
      brand_name: "Ventolin 816",
      generic_name: "Salbutamol",
      dose: "100 mg",
      price_EGP: 9.91
    },
    {
      id: 817,
      specialty: "Hematologist",
      brand_name: "Voltaren 817",
      generic_name: "Diclofenac",
      dose: "100 mg",
      price_EGP: 26.84
    },
    {
      id: 818,
      specialty: "Dermatologist",
      brand_name: "Nexium 818",
      generic_name: "Esomeprazole",
      dose: "20 mg",
      price_EGP: 166.71
    },
    {
      id: 819,
      specialty: "ENT",
      brand_name: "Coumadin 819",
      generic_name: "Warfarin",
      dose: "5 mg",
      price_EGP: 49.07
    },
    {
      id: 820,
      specialty: "General Practitioner",
      brand_name: "Lipitor 820",
      generic_name: "Atorvastatin",
      dose: "100 mg",
      price_EGP: 129.0
    },
    {
      id: 821,
      specialty: "General Practitioner",
      brand_name: "Femara 821",
      generic_name: "Letrozole",
      dose: "20 mg",
      price_EGP: 45.35
    },
    {
      id: 822,
      specialty: "ENT",
      brand_name: "Lasix 822",
      generic_name: "Furosemide",
      dose: "5 mg",
      price_EGP: 161.02
    },
    {
      id: 823,
      specialty: "Nephrologist",
      brand_name: "Herceptin 823",
      generic_name: "Trastuzumab",
      dose: "50 mg",
      price_EGP: 31.57
    },
    {
      id: 824,
      specialty: "ENT",
      brand_name: "Ventolin 824",
      generic_name: "Salbutamol",
      dose: "10 mg",
      price_EGP: 133.81
    },
    {
      id: 825,
      specialty: "Pediatrician",
      brand_name: "Sensodyne 825",
      generic_name: "Potassium Nitrate",
      dose: "20 mg",
      price_EGP: 37.55
    },
    {
      id: 826,
      specialty: "Dermatologist",
      brand_name: "Sensodyne 826",
      generic_name: "Potassium Nitrate",
      dose: "5 mg",
      price_EGP: 13.4
    },
    {
      id: 827,
      specialty: "Gastroenterologist",
      brand_name: "Zoloft 827",
      generic_name: "Sertraline",
      dose: "20 mg",
      price_EGP: 159.83
    },
    {
      id: 828,
      specialty: "Orthopedic",
      brand_name: "Accutane 828",
      generic_name: "Isotretinoin",
      dose: "5 mg",
      price_EGP: 171.97
    },
    {
      id: 829,
      specialty: "Hematologist",
      brand_name: "Panadol 829",
      generic_name: "Acetaminophen",
      dose: "5 mg",
      price_EGP: 176.07
    },
    {
      id: 830,
      specialty: "Endocrinologist",
      brand_name: "Cialis 830",
      generic_name: "Tadalafil",
      dose: "50 mg",
      price_EGP: 43.19
    },
    {
      id: 831,
      specialty: "Endocrinologist",
      brand_name: "Xalatan 831",
      generic_name: "Latanoprost",
      dose: "50 mg",
      price_EGP: 54.48
    },
    {
      id: 832,
      specialty: "Orthopedic",
      brand_name: "Lipitor 832",
      generic_name: "Atorvastatin",
      dose: "50 mg",
      price_EGP: 58.58
    },
    {
      id: 833,
      specialty: "Oncologist",
      brand_name: "Herceptin 833",
      generic_name: "Trastuzumab",
      dose: "20 mg",
      price_EGP: 172.47
    },
    {
      id: 834,
      specialty: "Ophthalmologist",
      brand_name: "Voltaren 834",
      generic_name: "Diclofenac",
      dose: "5 mg",
      price_EGP: 44.6
    },
    {
      id: 835,
      specialty: "Neurologist",
      brand_name: "Cialis 835",
      generic_name: "Tadalafil",
      dose: "20 mg",
      price_EGP: 198.67
    },
    {
      id: 836,
      specialty: "Urologist",
      brand_name: "Lyrica 836",
      generic_name: "Pregabalin",
      dose: "50 mg",
      price_EGP: 187.31
    },
    {
      id: 837,
      specialty: "Gastroenterologist",
      brand_name: "Panadol 837",
      generic_name: "Acetaminophen",
      dose: "10 mg",
      price_EGP: 93.64
    },
    {
      id: 838,
      specialty: "Hematologist",
      brand_name: "Panadol 838",
      generic_name: "Acetaminophen",
      dose: "5 mg",
      price_EGP: 191.46
    },
    {
      id: 839,
      specialty: "Neurologist",
      brand_name: "Xalatan 839",
      generic_name: "Latanoprost",
      dose: "20 mg",
      price_EGP: 42.71
    },
    {
      id: 840,
      specialty: "Rheumatologist",
      brand_name: "Zoloft 840",
      generic_name: "Sertraline",
      dose: "20 mg",
      price_EGP: 86.42
    },
    {
      id: 841,
      specialty: "Rheumatologist",
      brand_name: "Sensodyne 841",
      generic_name: "Potassium Nitrate",
      dose: "20 mg",
      price_EGP: 71.09
    },
    {
      id: 842,
      specialty: "Orthopedic",
      brand_name: "Panadol 842",
      generic_name: "Acetaminophen",
      dose: "50 mg",
      price_EGP: 177.12
    },
    {
      id: 843,
      specialty: "Nephrologist",
      brand_name: "Methotrexate 843",
      generic_name: "Methotrexate",
      dose: "10 mg",
      price_EGP: 75.09
    },
    {
      id: 844,
      specialty: "Allergist",
      brand_name: "Lyrica 844",
      generic_name: "Pregabalin",
      dose: "20 mg",
      price_EGP: 65.87
    },
    {
      id: 845,
      specialty: "Endocrinologist",
      brand_name: "Panadol 845",
      generic_name: "Acetaminophen",
      dose: "10 mg",
      price_EGP: 43.89
    },
    {
      id: 846,
      specialty: "Psychiatrist",
      brand_name: "Lyrica 846",
      generic_name: "Pregabalin",
      dose: "5 mg",
      price_EGP: 47.32
    },
    {
      id: 847,
      specialty: "Urologist",
      brand_name: "Lyrica 847",
      generic_name: "Pregabalin",
      dose: "5 mg",
      price_EGP: 187.25
    },
    {
      id: 848,
      specialty: "Gynecologist",
      brand_name: "Lasix 848",
      generic_name: "Furosemide",
      dose: "50 mg",
      price_EGP: 158.89
    },
    {
      id: 849,
      specialty: "Nephrologist",
      brand_name: "Lyrica 849",
      generic_name: "Pregabalin",
      dose: "20 mg",
      price_EGP: 127.16
    },
    {
      id: 850,
      specialty: "Gastroenterologist",
      brand_name: "Paracetamol 850",
      generic_name: "Acetaminophen",
      dose: "100 mg",
      price_EGP: 155.06
    },
    {
      id: 851,
      specialty: "Pediatrician",
      brand_name: "Lipitor 851",
      generic_name: "Atorvastatin",
      dose: "10 mg",
      price_EGP: 66.96
    },
    {
      id: 852,
      specialty: "Gastroenterologist",
      brand_name: "Femara 852",
      generic_name: "Letrozole",
      dose: "50 mg",
      price_EGP: 165.48
    },
    {
      id: 853,
      specialty: "Neurologist",
      brand_name: "Panadol 853",
      generic_name: "Acetaminophen",
      dose: "5 mg",
      price_EGP: 189.3
    },
    {
      id: 854,
      specialty: "Nephrologist",
      brand_name: "Cialis 854",
      generic_name: "Tadalafil",
      dose: "50 mg",
      price_EGP: 18.81
    },
    {
      id: 855,
      specialty: "ENT",
      brand_name: "Lasix 855",
      generic_name: "Furosemide",
      dose: "50 mg",
      price_EGP: 164.76
    },
    {
      id: 856,
      specialty: "Dermatologist",
      brand_name: "Lasix 856",
      generic_name: "Furosemide",
      dose: "100 mg",
      price_EGP: 194.01
    },
    {
      id: 857,
      specialty: "Cardiologist",
      brand_name: "Zoloft 857",
      generic_name: "Sertraline",
      dose: "5 mg",
      price_EGP: 70.54
    },
    {
      id: 858,
      specialty: "Nephrologist",
      brand_name: "Herceptin 858",
      generic_name: "Trastuzumab",
      dose: "5 mg",
      price_EGP: 98.46
    },
    {
      id: 859,
      specialty: "Psychiatrist",
      brand_name: "Panadol 859",
      generic_name: "Acetaminophen",
      dose: "100 mg",
      price_EGP: 93.63
    },
    {
      id: 860,
      specialty: "Allergist",
      brand_name: "Cialis 860",
      generic_name: "Tadalafil",
      dose: "100 mg",
      price_EGP: 138.78
    },
    {
      id: 861,
      specialty: "Orthopedic",
      brand_name: "Lasix 861",
      generic_name: "Furosemide",
      dose: "20 mg",
      price_EGP: 152.47
    },
    {
      id: 862,
      specialty: "Dermatologist",
      brand_name: "Claritin 862",
      generic_name: "Loratadine",
      dose: "50 mg",
      price_EGP: 88.84
    },
    {
      id: 863,
      specialty: "Nephrologist",
      brand_name: "Voltaren 863",
      generic_name: "Diclofenac",
      dose: "20 mg",
      price_EGP: 145.53
    },
    {
      id: 864,
      specialty: "Pediatrician",
      brand_name: "Femara 864",
      generic_name: "Letrozole",
      dose: "100 mg",
      price_EGP: 188.32
    },
    {
      id: 865,
      specialty: "Neurologist",
      brand_name: "Coumadin 865",
      generic_name: "Warfarin",
      dose: "5 mg",
      price_EGP: 20.47
    },
    {
      id: 866,
      specialty: "Nephrologist",
      brand_name: "Sensodyne 866",
      generic_name: "Potassium Nitrate",
      dose: "5 mg",
      price_EGP: 187.18
    },
    {
      id: 867,
      specialty: "Gynecologist",
      brand_name: "Ventolin 867",
      generic_name: "Salbutamol",
      dose: "100 mg",
      price_EGP: 73.82
    },
    {
      id: 868,
      specialty: "Ophthalmologist",
      brand_name: "Sensodyne 868",
      generic_name: "Potassium Nitrate",
      dose: "5 mg",
      price_EGP: 164.71
    },
    {
      id: 869,
      specialty: "Oncologist",
      brand_name: "Cialis 869",
      generic_name: "Tadalafil",
      dose: "50 mg",
      price_EGP: 113.75
    },
    {
      id: 870,
      specialty: "Dentist",
      brand_name: "Panadol 870",
      generic_name: "Acetaminophen",
      dose: "100 mg",
      price_EGP: 99.72
    },
    {
      id: 871,
      specialty: "Hematologist",
      brand_name: "Panadol 871",
      generic_name: "Acetaminophen",
      dose: "10 mg",
      price_EGP: 130.13
    },
    {
      id: 872,
      specialty: "Endocrinologist",
      brand_name: "Nexium 872",
      generic_name: "Esomeprazole",
      dose: "100 mg",
      price_EGP: 63.75
    },
    {
      id: 873,
      specialty: "General Practitioner",
      brand_name: "Voltaren 873",
      generic_name: "Diclofenac",
      dose: "20 mg",
      price_EGP: 65.08
    },
    {
      id: 874,
      specialty: "Hematologist",
      brand_name: "Voltaren 874",
      generic_name: "Diclofenac",
      dose: "10 mg",
      price_EGP: 148.01
    },
    {
      id: 875,
      specialty: "Hematologist",
      brand_name: "Herceptin 875",
      generic_name: "Trastuzumab",
      dose: "5 mg",
      price_EGP: 18.81
    },
    {
      id: 876,
      specialty: "Cardiologist",
      brand_name: "Glucophage 876",
      generic_name: "Metformin",
      dose: "5 mg",
      price_EGP: 161.12
    },
    {
      id: 877,
      specialty: "Endocrinologist",
      brand_name: "Ventolin 877",
      generic_name: "Salbutamol",
      dose: "5 mg",
      price_EGP: 104.55
    },
    {
      id: 878,
      specialty: "ENT",
      brand_name: "Cialis 878",
      generic_name: "Tadalafil",
      dose: "100 mg",
      price_EGP: 186.72
    },
    {
      id: 879,
      specialty: "Dentist",
      brand_name: "Herceptin 879",
      generic_name: "Trastuzumab",
      dose: "20 mg",
      price_EGP: 18.5
    },
    {
      id: 880,
      specialty: "Neurologist",
      brand_name: "Accutane 880",
      generic_name: "Isotretinoin",
      dose: "50 mg",
      price_EGP: 73.33
    },
    {
      id: 881,
      specialty: "Ophthalmologist",
      brand_name: "Femara 881",
      generic_name: "Letrozole",
      dose: "50 mg",
      price_EGP: 157.16
    },
    {
      id: 882,
      specialty: "Endocrinologist",
      brand_name: "Coumadin 882",
      generic_name: "Warfarin",
      dose: "20 mg",
      price_EGP: 149.39
    },
    {
      id: 883,
      specialty: "Oncologist",
      brand_name: "Voltaren 883",
      generic_name: "Diclofenac",
      dose: "100 mg",
      price_EGP: 30.93
    },
    {
      id: 884,
      specialty: "General Practitioner",
      brand_name: "Cialis 884",
      generic_name: "Tadalafil",
      dose: "50 mg",
      price_EGP: 179.56
    },
    {
      id: 885,
      specialty: "Pulmonologist",
      brand_name: "Lyrica 885",
      generic_name: "Pregabalin",
      dose: "10 mg",
      price_EGP: 179.65
    },
    {
      id: 886,
      specialty: "Rheumatologist",
      brand_name: "Paracetamol 886",
      generic_name: "Acetaminophen",
      dose: "5 mg",
      price_EGP: 7.54
    },
    {
      id: 887,
      specialty: "Endocrinologist",
      brand_name: "Ventolin 887",
      generic_name: "Salbutamol",
      dose: "20 mg",
      price_EGP: 175.54
    },
    {
      id: 888,
      specialty: "ENT",
      brand_name: "Ventolin 888",
      generic_name: "Salbutamol",
      dose: "10 mg",
      price_EGP: 24.81
    },
    {
      id: 889,
      specialty: "Hematologist",
      brand_name: "Panadol 889",
      generic_name: "Acetaminophen",
      dose: "100 mg",
      price_EGP: 82.86
    },
    {
      id: 890,
      specialty: "Neurologist",
      brand_name: "Zoloft 890",
      generic_name: "Sertraline",
      dose: "20 mg",
      price_EGP: 17.03
    },
    {
      id: 891,
      specialty: "ENT",
      brand_name: "Claritin 891",
      generic_name: "Loratadine",
      dose: "50 mg",
      price_EGP: 50.54
    },
    {
      id: 892,
      specialty: "Allergist",
      brand_name: "Panadol 892",
      generic_name: "Acetaminophen",
      dose: "5 mg",
      price_EGP: 129.14
    },
    {
      id: 893,
      specialty: "Urologist",
      brand_name: "Femara 893",
      generic_name: "Letrozole",
      dose: "10 mg",
      price_EGP: 192.2
    },
    {
      id: 894,
      specialty: "Cardiologist",
      brand_name: "Nexium 894",
      generic_name: "Esomeprazole",
      dose: "5 mg",
      price_EGP: 88.48
    },
    {
      id: 895,
      specialty: "ENT",
      brand_name: "Ventolin 895",
      generic_name: "Salbutamol",
      dose: "5 mg",
      price_EGP: 176.05
    },
    {
      id: 896,
      specialty: "Ophthalmologist",
      brand_name: "Femara 896",
      generic_name: "Letrozole",
      dose: "5 mg",
      price_EGP: 33.58
    },
    {
      id: 897,
      specialty: "Rheumatologist",
      brand_name: "Claritin 897",
      generic_name: "Loratadine",
      dose: "5 mg",
      price_EGP: 153.88
    },
    {
      id: 898,
      specialty: "General Practitioner",
      brand_name: "Accutane 898",
      generic_name: "Isotretinoin",
      dose: "20 mg",
      price_EGP: 94.91
    },
    {
      id: 899,
      specialty: "Ophthalmologist",
      brand_name: "Zoloft 899",
      generic_name: "Sertraline",
      dose: "50 mg",
      price_EGP: 190.97
    },
    {
      id: 900,
      specialty: "Ophthalmologist",
      brand_name: "Cialis 900",
      generic_name: "Tadalafil",
      dose: "10 mg",
      price_EGP: 28.99
    },
    {
      id: 901,
      specialty: "Nephrologist",
      brand_name: "Femara 901",
      generic_name: "Letrozole",
      dose: "10 mg",
      price_EGP: 151.65
    },
    {
      id: 902,
      specialty: "Psychiatrist",
      brand_name: "Lipitor 902",
      generic_name: "Atorvastatin",
      dose: "100 mg",
      price_EGP: 159.86
    },
    {
      id: 903,
      specialty: "Gastroenterologist",
      brand_name: "Voltaren 903",
      generic_name: "Diclofenac",
      dose: "100 mg",
      price_EGP: 38.43
    },
    {
      id: 904,
      specialty: "Dermatologist",
      brand_name: "Augmentin 904",
      generic_name: "Amoxicillin/Clavulanic Acid",
      dose: "20 mg",
      price_EGP: 71.13
    },
    {
      id: 905,
      specialty: "Neurologist",
      brand_name: "Nexium 905",
      generic_name: "Esomeprazole",
      dose: "5 mg",
      price_EGP: 142.05
    },
    {
      id: 906,
      specialty: "Pulmonologist",
      brand_name: "Xalatan 906",
      generic_name: "Latanoprost",
      dose: "10 mg",
      price_EGP: 146.43
    },
    {
      id: 907,
      specialty: "Pediatrician",
      brand_name: "Femara 907",
      generic_name: "Letrozole",
      dose: "10 mg",
      price_EGP: 35.85
    },
    {
      id: 908,
      specialty: "Pediatrician",
      brand_name: "Herceptin 908",
      generic_name: "Trastuzumab",
      dose: "50 mg",
      price_EGP: 142.7
    },
    {
      id: 909,
      specialty: "General Practitioner",
      brand_name: "Lasix 909",
      generic_name: "Furosemide",
      dose: "10 mg",
      price_EGP: 185.18
    },
    {
      id: 910,
      specialty: "Orthopedic",
      brand_name: "Glucophage 910",
      generic_name: "Metformin",
      dose: "5 mg",
      price_EGP: 72.56
    },
    {
      id: 911,
      specialty: "Hematologist",
      brand_name: "Sensodyne 911",
      generic_name: "Potassium Nitrate",
      dose: "100 mg",
      price_EGP: 171.75
    },
    {
      id: 912,
      specialty: "Hematologist",
      brand_name: "Xalatan 912",
      generic_name: "Latanoprost",
      dose: "20 mg",
      price_EGP: 69.02
    },
    {
      id: 913,
      specialty: "Ophthalmologist",
      brand_name: "Methotrexate 913",
      generic_name: "Methotrexate",
      dose: "10 mg",
      price_EGP: 10.06
    },
    {
      id: 914,
      specialty: "General Practitioner",
      brand_name: "Xalatan 914",
      generic_name: "Latanoprost",
      dose: "10 mg",
      price_EGP: 101.81
    },
    {
      id: 915,
      specialty: "Pulmonologist",
      brand_name: "Panadol 915",
      generic_name: "Acetaminophen",
      dose: "100 mg",
      price_EGP: 147.0
    },
    {
      id: 916,
      specialty: "Dermatologist",
      brand_name: "Coumadin 916",
      generic_name: "Warfarin",
      dose: "10 mg",
      price_EGP: 112.15
    },
    {
      id: 917,
      specialty: "Endocrinologist",
      brand_name: "Accutane 917",
      generic_name: "Isotretinoin",
      dose: "10 mg",
      price_EGP: 40.02
    },
    {
      id: 918,
      specialty: "Rheumatologist",
      brand_name: "Cialis 918",
      generic_name: "Tadalafil",
      dose: "100 mg",
      price_EGP: 56.42
    },
    {
      id: 919,
      specialty: "General Practitioner",
      brand_name: "Lasix 919",
      generic_name: "Furosemide",
      dose: "5 mg",
      price_EGP: 177.39
    },
    {
      id: 920,
      specialty: "Urologist",
      brand_name: "Augmentin 920",
      generic_name: "Amoxicillin/Clavulanic Acid",
      dose: "5 mg",
      price_EGP: 93.62
    },
    {
      id: 921,
      specialty: "Hematologist",
      brand_name: "Paracetamol 921",
      generic_name: "Acetaminophen",
      dose: "50 mg",
      price_EGP: 99.28
    },
    {
      id: 922,
      specialty: "Rheumatologist",
      brand_name: "Voltaren 922",
      generic_name: "Diclofenac",
      dose: "100 mg",
      price_EGP: 120.44
    },
    {
      id: 923,
      specialty: "Hematologist",
      brand_name: "Augmentin 923",
      generic_name: "Amoxicillin/Clavulanic Acid",
      dose: "50 mg",
      price_EGP: 32.64
    },
    {
      id: 924,
      specialty: "Psychiatrist",
      brand_name: "Accutane 924",
      generic_name: "Isotretinoin",
      dose: "20 mg",
      price_EGP: 52.42
    },
    {
      id: 925,
      specialty: "Hematologist",
      brand_name: "Sensodyne 925",
      generic_name: "Potassium Nitrate",
      dose: "5 mg",
      price_EGP: 197.0
    },
    {
      id: 926,
      specialty: "Cardiologist",
      brand_name: "Nexium 926",
      generic_name: "Esomeprazole",
      dose: "5 mg",
      price_EGP: 19.49
    },
    {
      id: 927,
      specialty: "Endocrinologist",
      brand_name: "Femara 927",
      generic_name: "Letrozole",
      dose: "20 mg",
      price_EGP: 109.32
    },
    {
      id: 928,
      specialty: "Pulmonologist",
      brand_name: "Nexium 928",
      generic_name: "Esomeprazole",
      dose: "50 mg",
      price_EGP: 106.09
    },
    {
      id: 929,
      specialty: "Gynecologist",
      brand_name: "Panadol 929",
      generic_name: "Acetaminophen",
      dose: "20 mg",
      price_EGP: 129.39
    },
    {
      id: 930,
      specialty: "Gynecologist",
      brand_name: "Claritin 930",
      generic_name: "Loratadine",
      dose: "10 mg",
      price_EGP: 51.73
    },
    {
      id: 931,
      specialty: "Hematologist",
      brand_name: "Glucophage 931",
      generic_name: "Metformin",
      dose: "100 mg",
      price_EGP: 139.23
    },
    {
      id: 932,
      specialty: "Nephrologist",
      brand_name: "Nexium 932",
      generic_name: "Esomeprazole",
      dose: "10 mg",
      price_EGP: 133.98
    },
    {
      id: 933,
      specialty: "Nephrologist",
      brand_name: "Accutane 933",
      generic_name: "Isotretinoin",
      dose: "10 mg",
      price_EGP: 176.83
    },
    {
      id: 934,
      specialty: "Nephrologist",
      brand_name: "Femara 934",
      generic_name: "Letrozole",
      dose: "5 mg",
      price_EGP: 9.28
    },
    {
      id: 935,
      specialty: "Allergist",
      brand_name: "Sensodyne 935",
      generic_name: "Potassium Nitrate",
      dose: "10 mg",
      price_EGP: 181.76
    },
    {
      id: 936,
      specialty: "Pulmonologist",
      brand_name: "Glucophage 936",
      generic_name: "Metformin",
      dose: "20 mg",
      price_EGP: 166.64
    },
    {
      id: 937,
      specialty: "ENT",
      brand_name: "Zoloft 937",
      generic_name: "Sertraline",
      dose: "50 mg",
      price_EGP: 45.74
    },
    {
      id: 938,
      specialty: "Neurologist",
      brand_name: "Xalatan 938",
      generic_name: "Latanoprost",
      dose: "20 mg",
      price_EGP: 47.62
    },
    {
      id: 939,
      specialty: "Rheumatologist",
      brand_name: "Panadol 939",
      generic_name: "Acetaminophen",
      dose: "100 mg",
      price_EGP: 121.81
    },
    {
      id: 940,
      specialty: "Gastroenterologist",
      brand_name: "Nexium 940",
      generic_name: "Esomeprazole",
      dose: "20 mg",
      price_EGP: 121.34
    },
    {
      id: 941,
      specialty: "Nephrologist",
      brand_name: "Ventolin 941",
      generic_name: "Salbutamol",
      dose: "20 mg",
      price_EGP: 175.92
    },
    {
      id: 942,
      specialty: "Orthopedic",
      brand_name: "Lyrica 942",
      generic_name: "Pregabalin",
      dose: "10 mg",
      price_EGP: 87.24
    },
    {
      id: 943,
      specialty: "Pulmonologist",
      brand_name: "Augmentin 943",
      generic_name: "Amoxicillin/Clavulanic Acid",
      dose: "100 mg",
      price_EGP: 174.63
    },
    {
      id: 944,
      specialty: "Orthopedic",
      brand_name: "Xalatan 944",
      generic_name: "Latanoprost",
      dose: "5 mg",
      price_EGP: 163.23
    },
    {
      id: 945,
      specialty: "Rheumatologist",
      brand_name: "Claritin 945",
      generic_name: "Loratadine",
      dose: "50 mg",
      price_EGP: 34.65
    },
    {
      id: 946,
      specialty: "Rheumatologist",
      brand_name: "Paracetamol 946",
      generic_name: "Acetaminophen",
      dose: "20 mg",
      price_EGP: 53.22
    },
    {
      id: 947,
      specialty: "Dentist",
      brand_name: "Glucophage 947",
      generic_name: "Metformin",
      dose: "10 mg",
      price_EGP: 52.8
    },
    {
      id: 948,
      specialty: "Dermatologist",
      brand_name: "Sensodyne 948",
      generic_name: "Potassium Nitrate",
      dose: "100 mg",
      price_EGP: 96.89
    },
    {
      id: 949,
      specialty: "Dentist",
      brand_name: "Nexium 949",
      generic_name: "Esomeprazole",
      dose: "100 mg",
      price_EGP: 150.4
    },
    {
      id: 950,
      specialty: "Rheumatologist",
      brand_name: "Lipitor 950",
      generic_name: "Atorvastatin",
      dose: "20 mg",
      price_EGP: 62.71
    },
    {
      id: 951,
      specialty: "Allergist",
      brand_name: "Coumadin 951",
      generic_name: "Warfarin",
      dose: "50 mg",
      price_EGP: 195.74
    },
    {
      id: 952,
      specialty: "Allergist",
      brand_name: "Lipitor 952",
      generic_name: "Atorvastatin",
      dose: "5 mg",
      price_EGP: 165.6
    },
    {
      id: 953,
      specialty: "Hematologist",
      brand_name: "Femara 953",
      generic_name: "Letrozole",
      dose: "20 mg",
      price_EGP: 61.65
    },
    {
      id: 954,
      specialty: "Oncologist",
      brand_name: "Methotrexate 954",
      generic_name: "Methotrexate",
      dose: "100 mg",
      price_EGP: 69.06
    },
    {
      id: 955,
      specialty: "Oncologist",
      brand_name: "Accutane 955",
      generic_name: "Isotretinoin",
      dose: "10 mg",
      price_EGP: 108.8
    },
    {
      id: 956,
      specialty: "Pulmonologist",
      brand_name: "Lipitor 956",
      generic_name: "Atorvastatin",
      dose: "5 mg",
      price_EGP: 21.93
    },
    {
      id: 957,
      specialty: "Cardiologist",
      brand_name: "Lyrica 957",
      generic_name: "Pregabalin",
      dose: "20 mg",
      price_EGP: 25.18
    },
    {
      id: 958,
      specialty: "Pulmonologist",
      brand_name: "Herceptin 958",
      generic_name: "Trastuzumab",
      dose: "10 mg",
      price_EGP: 111.29
    },
    {
      id: 959,
      specialty: "ENT",
      brand_name: "Voltaren 959",
      generic_name: "Diclofenac",
      dose: "10 mg",
      price_EGP: 57.5
    },
    {
      id: 960,
      specialty: "Psychiatrist",
      brand_name: "Augmentin 960",
      generic_name: "Amoxicillin/Clavulanic Acid",
      dose: "100 mg",
      price_EGP: 8.65
    },
    {
      id: 961,
      specialty: "Rheumatologist",
      brand_name: "Lipitor 961",
      generic_name: "Atorvastatin",
      dose: "10 mg",
      price_EGP: 76.2
    },
    {
      id: 962,
      specialty: "Rheumatologist",
      brand_name: "Augmentin 962",
      generic_name: "Amoxicillin/Clavulanic Acid",
      dose: "100 mg",
      price_EGP: 114.71
    },
    {
      id: 963,
      specialty: "General Practitioner",
      brand_name: "Lyrica 963",
      generic_name: "Pregabalin",
      dose: "5 mg",
      price_EGP: 22.9
    },
    {
      id: 964,
      specialty: "ENT",
      brand_name: "Methotrexate 964",
      generic_name: "Methotrexate",
      dose: "50 mg",
      price_EGP: 172.85
    },
    {
      id: 965,
      specialty: "Oncologist",
      brand_name: "Lipitor 965",
      generic_name: "Atorvastatin",
      dose: "10 mg",
      price_EGP: 172.84
    },
    {
      id: 966,
      specialty: "Rheumatologist",
      brand_name: "Panadol 966",
      generic_name: "Acetaminophen",
      dose: "100 mg",
      price_EGP: 32.82
    },
    {
      id: 967,
      specialty: "Ophthalmologist",
      brand_name: "Voltaren 967",
      generic_name: "Diclofenac",
      dose: "5 mg",
      price_EGP: 48.58
    },
    {
      id: 968,
      specialty: "Cardiologist",
      brand_name: "Panadol 968",
      generic_name: "Acetaminophen",
      dose: "50 mg",
      price_EGP: 151.97
    },
    {
      id: 969,
      specialty: "Endocrinologist",
      brand_name: "Panadol 969",
      generic_name: "Acetaminophen",
      dose: "10 mg",
      price_EGP: 192.92
    },
    {
      id: 970,
      specialty: "Rheumatologist",
      brand_name: "Glucophage 970",
      generic_name: "Metformin",
      dose: "100 mg",
      price_EGP: 66.52
    },
    {
      id: 971,
      specialty: "Urologist",
      brand_name: "Herceptin 971",
      generic_name: "Trastuzumab",
      dose: "20 mg",
      price_EGP: 120.77
    },
    {
      id: 972,
      specialty: "Dentist",
      brand_name: "Femara 972",
      generic_name: "Letrozole",
      dose: "20 mg",
      price_EGP: 83.38
    },
    {
      id: 973,
      specialty: "Ophthalmologist",
      brand_name: "Lipitor 973",
      generic_name: "Atorvastatin",
      dose: "5 mg",
      price_EGP: 124.54
    },
    {
      id: 974,
      specialty: "Orthopedic",
      brand_name: "Glucophage 974",
      generic_name: "Metformin",
      dose: "50 mg",
      price_EGP: 46.03
    },
    {
      id: 975,
      specialty: "Endocrinologist",
      brand_name: "Femara 975",
      generic_name: "Letrozole",
      dose: "100 mg",
      price_EGP: 35.23
    },
    {
      id: 976,
      specialty: "Dermatologist",
      brand_name: "Lipitor 976",
      generic_name: "Atorvastatin",
      dose: "100 mg",
      price_EGP: 150.81
    },
    {
      id: 977,
      specialty: "Allergist",
      brand_name: "Zoloft 977",
      generic_name: "Sertraline",
      dose: "50 mg",
      price_EGP: 191.18
    },
    {
      id: 978,
      specialty: "Dermatologist",
      brand_name: "Ventolin 978",
      generic_name: "Salbutamol",
      dose: "50 mg",
      price_EGP: 59.13
    },
    {
      id: 979,
      specialty: "Oncologist",
      brand_name: "Panadol 979",
      generic_name: "Acetaminophen",
      dose: "5 mg",
      price_EGP: 96.03
    },
    {
      id: 980,
      specialty: "Rheumatologist",
      brand_name: "Coumadin 980",
      generic_name: "Warfarin",
      dose: "5 mg",
      price_EGP: 92.5
    },
    {
      id: 981,
      specialty: "Pediatrician",
      brand_name: "Paracetamol 981",
      generic_name: "Acetaminophen",
      dose: "100 mg",
      price_EGP: 149.2
    },
    {
      id: 982,
      specialty: "Endocrinologist",
      brand_name: "Ventolin 982",
      generic_name: "Salbutamol",
      dose: "100 mg",
      price_EGP: 49.96
    },
    {
      id: 983,
      specialty: "Urologist",
      brand_name: "Claritin 983",
      generic_name: "Loratadine",
      dose: "10 mg",
      price_EGP: 9.03
    },
    {
      id: 984,
      specialty: "ENT",
      brand_name: "Methotrexate 984",
      generic_name: "Methotrexate",
      dose: "5 mg",
      price_EGP: 193.23
    },
    {
      id: 985,
      specialty: "Pulmonologist",
      brand_name: "Xalatan 985",
      generic_name: "Latanoprost",
      dose: "20 mg",
      price_EGP: 159.36
    },
    {
      id: 986,
      specialty: "Psychiatrist",
      brand_name: "Lasix 986",
      generic_name: "Furosemide",
      dose: "100 mg",
      price_EGP: 16.92
    },
    {
      id: 987,
      specialty: "Psychiatrist",
      brand_name: "Paracetamol 987",
      generic_name: "Acetaminophen",
      dose: "100 mg",
      price_EGP: 104.78
    },
    {
      id: 988,
      specialty: "Orthopedic",
      brand_name: "Nexium 988",
      generic_name: "Esomeprazole",
      dose: "10 mg",
      price_EGP: 29.49
    },
    {
      id: 989,
      specialty: "General Practitioner",
      brand_name: "Coumadin 989",
      generic_name: "Warfarin",
      dose: "50 mg",
      price_EGP: 113.0
    },
    {
      id: 990,
      specialty: "Psychiatrist",
      brand_name: "Zoloft 990",
      generic_name: "Sertraline",
      dose: "50 mg",
      price_EGP: 60.42
    },
    {
      id: 991,
      specialty: "Endocrinologist",
      brand_name: "Lasix 991",
      generic_name: "Furosemide",
      dose: "100 mg",
      price_EGP: 77.63
    },
    {
      id: 992,
      specialty: "Dentist",
      brand_name: "Zoloft 992",
      generic_name: "Sertraline",
      dose: "100 mg",
      price_EGP: 21.19
    },
    {
      id: 993,
      specialty: "Pulmonologist",
      brand_name: "Nexium 993",
      generic_name: "Esomeprazole",
      dose: "20 mg",
      price_EGP: 16.8
    },
    {
      id: 994,
      specialty: "Dentist",
      brand_name: "Paracetamol 994",
      generic_name: "Acetaminophen",
      dose: "50 mg",
      price_EGP: 17.39
    },
    {
      id: 995,
      specialty: "Ophthalmologist",
      brand_name: "Lipitor 995",
      generic_name: "Atorvastatin",
      dose: "5 mg",
      price_EGP: 192.46
    },
    {
      id: 996,
      specialty: "Gynecologist",
      brand_name: "Xalatan 996",
      generic_name: "Latanoprost",
      dose: "5 mg",
      price_EGP: 196.31
    },
    {
      id: 997,
      specialty: "Dentist",
      brand_name: "Lyrica 997",
      generic_name: "Pregabalin",
      dose: "10 mg",
      price_EGP: 182.93
    },
    {
      id: 998,
      specialty: "Psychiatrist",
      brand_name: "Augmentin 998",
      generic_name: "Amoxicillin/Clavulanic Acid",
      dose: "100 mg",
      price_EGP: 8.5
    },
    {
      id: 999,
      specialty: "Dentist",
      brand_name: "Methotrexate 999",
      generic_name: "Methotrexate",
      dose: "50 mg",
      price_EGP: 71.06
    },
    {
      id: 1000,
      specialty: "Psychiatrist",
      brand_name: "Augmentin 1000",
      generic_name: "Amoxicillin/Clavulanic Acid",
      dose: "50 mg",
      price_EGP: 76.0
    }
  ]

  getdrugs(){
    return this.drugs;
  }

  public cartitems:any[] =[];
  addDrug(drug:any):void{
    this.cartitems.push(drug);
  }
  getcart(){
    return this.cartitems;
  }
  deletedrug(){
    this.cartitems.pop();
  }



  mails=[
    {
      email:"Bakr@gmail",
      password:"Bakr2000"
    },
    {
      email:"mo@gmail",
      password:"mo2000"
    },
    {
      email:"yosef@gmail",
      password:"yosef2000"
    },
    {
      email:"ahmed@gmail",
      password:"ahmed2000"
    }
  ]
  getmails(){
    return this.mails;
  }
  adduser(mail: {email:string,password:string}){
    this.mails.push(mail);
  }
}
