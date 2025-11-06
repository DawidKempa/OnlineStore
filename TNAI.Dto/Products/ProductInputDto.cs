using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace TNAI.Dto.Products
{
    public class ProductInputDto
    {
        [Required]
        [MaxLength(255)]
        public string Name { get; set; }
        public int CategoryId { get; set; }
    }
}
