function analyze(text){const words=text.trim()?text.trim().split(/\s+/):[];
 const sentences=(text.match(/[.!?]+/g)||[]).length;
 const paragraphs=text.trim()?text.trim().split(/\n\s*\n/).length:0;
 return {words:words.length,characters:text.length,sentences,paragraphs,
 readingMinutes:+(words.length/200).toFixed(2)};}
module.exports={analyze};
