$(document).ready(function(){

  $('form').on('submit', function(e){
    e.preventDefault() 
    const tarefa = $('#tarefa').val() 
    const novo = $('<li></li>')       
    novo.text(tarefa)                 
    novo.appendTo('ul')   
    
   $('#tarefa').val(" ")
    
    novo.on('click', function () {
    $(this).toggleClass('concluido');
      });
           
  })

})
