using AutoMapper;
using TNAI.Dto.Categories;
using TNAI.Model.Entities;

namespace TNAI.Api.Configurations.Profiles
{
    public class CategoryProfile : Profile
    {
        public CategoryProfile()
        {
            CreateMap<Category, CategoryDto>().ForMember(x => x.ProductsCount, d => d.MapFrom(s => s.Products == null ? 0 : s.Products.Count));
        }
    }
}
