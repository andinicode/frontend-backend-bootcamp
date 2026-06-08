 /**
   * TODO:
   * Lengkapilah fungsi ini agar dapat menghasilkan output berupa kategori bilangan berdasarkan input yang diberikan.
   * Dengan ketentuan sebagai berikut:
   * 1. Jika input bukan number, bangkitkan (throw) error.
   * 2. Jika input adalah bilangan genap, kembalikan dengan nilai "Genap".
   * 3. Jika input adalah bilangan ganjil, kembalikan dengan nilai "Ganjil".
   * 4. Jika input adalah bilangan prima, kembalikan dengan nilai "Prima".
   * 5. Jika input adalah nol, kategorikan kembalikan dengan nilai "Nol".
   * 6. Jika input negatif, kembalikan dengan nilai "Negatif".
   */

 function categorizeNumber(input) {
    if (typeof input !== "number") {
      throw new Error("Input harus bilangan bulat");
  }
    function bilPrim(angka){
      if (angka <= 1) return false;
      for (let i = 2; i <= Math.sqrt(angka); i++) {
        if (angka % i === 0) return false;
      }
      return true
    }
    let output;
  
      if (bilPrim(input)) {
        output = "Prima";
      } else if (input ===0) {
        output = "Nol";
    } else if (input < 0) {
      output = "Negatif";
    } else if (input % 2 !== 0) {
      output = "Ganjil";
    } else if ( input % 2 === 0) {
      output = "Genap";
    }
    return output;
  }
  
  // Contoh
  console.log(categorizeNumber(17)); // Output: "Prima"
  console.log(categorizeNumber(17)); // Output: "Ganjil"
  console.log(categorizeNumber(0)); // Output: "Nol"
  console.log(categorizeNumber(-5)); // Output: "Negatif"
  console.log(categorizeNumber(12)); // Output: "Genap"
  
  try {
    categorizeNumber('abc');
  } catch (error) {
    console.log(error.message);
  } // Output: "Input harus berupa bilangan bulat"
  