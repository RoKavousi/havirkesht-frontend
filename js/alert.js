window.Alert = {
    success(msg) {
      Swal.fire({
        icon: 'success',
        title: 'موفق',
        text: msg,
        confirmButtonText: 'باشه',
        confirmButtonColor: '#22c55e',
      });
    },
  
    error(msg) {
      Swal.fire({
        icon: 'error',
        title: 'خطا',
        text: msg,
        confirmButtonText: 'متوجه شدم',
        confirmButtonColor: '#ef4444',
      });
    },
  
    warning(msg) {
      Swal.fire({
        icon: 'warning',
        title: 'هشدار',
        text: msg,
        confirmButtonText: 'باشه',
        confirmButtonColor: '#f59e0b',
      });
    },
  
    confirm(msg) {
      return Swal.fire({
        icon: 'question',
        title: 'تأیید',
        text: msg,
        showCancelButton: true,
        confirmButtonText: 'بله',
        cancelButtonText: 'خیر',
        confirmButtonColor: '#ef4444',
        cancelButtonColor: '#6b7280',
      });
    },
  };
  