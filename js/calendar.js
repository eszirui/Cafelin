document.addEventListener("DOMContentLoaded", function() {
    flatpickr("#fecha", {
      dateFormat: "Y-m-d",
      minDate: "today",
      disable: [
        function(date) {
          return (date.getDay() === 0 || date.getDay() === 6);
        }
      ],
      locale: {
        firstDayOfWeek: 1
      }
    });
  });