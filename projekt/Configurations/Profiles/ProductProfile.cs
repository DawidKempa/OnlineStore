using AutoMapper;
using TNAI.Dto.Products;
using TNAI.Model.Entities;

namespace TNAI.Api.Configurations.Profiles
{
    public class ProductProfile : Profile
    {
        public ProductProfile()
        {
            CreateMap<Product,ProductDto>().ForMember(x => x.Name, d => d.MapFrom(s => s.Name));
        }
    }
}
